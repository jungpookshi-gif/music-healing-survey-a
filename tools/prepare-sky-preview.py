"""Stage a verified GitHub development tree in the existing private Site checkout."""
import argparse
import hashlib
import json
from pathlib import Path
import re
import shutil
import tempfile

def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--source', type=Path, required=True)
    parser.add_argument('--tree', type=Path, required=True, help='GitHub recursive tree response')
    parser.add_argument('--commit', required=True)
    parser.add_argument('--site-checkout', type=Path, required=True)
    parser.add_argument('--project-id', required=True)
    parser.add_argument('--audio-qa', type=Path, required=True, help='Private accepted Phase 9 SHA-256 CSV')
    parser.add_argument('--private-candidates', type=Path, help='Private sourced catalogue for review')
    parser.add_argument('--acceptance', type=Path, help='Private playback and rights evidence')
    args = parser.parse_args()
    if not re.fullmatch(r'[0-9a-f]{40}', args.commit):
        raise ValueError('Use the complete verified GitHub development commit SHA.')
    tree = json.loads(args.tree.read_bytes())
    if tree.get('truncated') or not tree.get('tree'):
        raise ValueError('A complete GitHub tree is required.')
    site = args.site_checkout.resolve()
    manifest = json.loads((site / '.openai/hosting.json').read_text())
    if manifest.get('project_id') != args.project_id or manifest.get('static', {}).get('directory') != 'dist':
        raise ValueError('This is not the intended private preview checkout.')
    output = site / 'dist'
    if output.is_symlink():
        raise ValueError('The preview build must be a local directory.')
    import csv
    with args.audio_qa.open(newline='') as evidence:
        accepted = {Path(row['file']).name:row['sha256'] for row in csv.DictReader(evidence)
                    if row['phase9_and_v2_exact_match'] == 'PASS'}
    if len(accepted) != 26:
        raise ValueError('The 26 accepted private audio hashes are required.')
    source = args.source.resolve()
    with tempfile.TemporaryDirectory(dir=site) as directory:
        staging = Path(directory)
        for node in tree['tree']:
            if node['type'] != 'blob':
                continue
            name = Path(node['path'])
            if name.is_absolute() or {'..','.git'} & set(name.parts) or node.get('mode') not in ('100644','100755'):
                raise ValueError(f'Unsafe source entry {name}')
            item = source / name
            if item.is_symlink() or not item.resolve().is_relative_to(source):
                raise ValueError(f'Untrusted local path {name}')
            content = item.read_bytes()
            if hashlib.sha1(f'blob {len(content)}\0'.encode() + content).hexdigest() != node['sha']:
                raise ValueError(f'Working copy differs from GitHub at {name}')
            if name.parts[0] in ('tools','tests','.github') or name.suffix == '.md':
                continue
            if name.suffix not in ('.css','.html','.js') and name.as_posix() != '.nojekyll' and not (
                name.suffix == '.json' and name.parent.as_posix() == 'explore/sky/catalogue/release'
            ):
                raise ValueError(f'Unexpected public asset {name}')
            if name.parts[0] == 'private-preview':
                name = Path('admin', *name.parts[1:])
            target = staging / name
            target.parent.mkdir(parents=True,exist_ok=True)
            target.write_bytes(content)
        manager = staging / 'admin/library'
        if not (manager / 'index.html').is_file():
            raise ValueError('The owner-only Library Manager is missing.')
        candidates = args.private_candidates or output / 'admin/library/candidates.json'
        if candidates.is_file():
            records = json.loads(candidates.read_bytes())
            if records.get('schema') != 'music-healing-dna.catalogue.v1' or any(
                row.get('status') not in ('draft', 'pending', 'rights-pending') for row in records['tracks']
            ):
                raise ValueError('The private candidate catalogue must be in review.')
            shutil.copyfile(candidates, manager / 'candidates.json')
        acceptance = args.acceptance or output / 'admin/library/acceptance.json'
        if acceptance.is_file():
            proof = json.loads(acceptance.read_bytes())
            if proof.get('schema') != 'music-healing-dna.playback-acceptance.v1' or not isinstance(proof.get('records'), list):
                raise ValueError('Invalid private acceptance evidence.')
            shutil.copyfile(acceptance, manager / 'acceptance.json')
        gateway = staging / 'admin/index.html'
        markup = gateway.read_text()
        marker = '</div></section></main>'
        if markup.count(marker) != 1:
            raise ValueError('The private admin gateway has changed.')
        gateway.write_text(markup.replace(marker, '</div><p><a class="button" href="./library/">Music Library Manager</a></p></section></main>'))
        if not (staging / 'explore/sky/diagnostics/index.html').is_file():
            raise ValueError('The diagnostics page is missing.')
        private_source = output / 'explore/sky'
        private_target = staging / 'explore/sky'
        tracks = (private_source / 'tracks.js').read_text()
        prefix = 'export const TRACKS = '
        if not tracks.startswith(prefix):
            raise ValueError('Unrecognized private catalog.')
        catalog, end = json.JSONDecoder().raw_decode(tracks[len(prefix):])
        if tracks[len(prefix)+end:].strip() != ';':
            raise ValueError('The private catalog must contain literal metadata only.')
        files = {item['file'].removeprefix('./audio/') for item in catalog}
        if len(catalog) != 26 or files != set(accepted) or any(item['file'] != './audio/'+Path(item['file']).name for item in catalog):
            raise ValueError('Private catalog differs from the reviewed audio list.')
        (private_target / 'audio').mkdir()
        for file, sha in accepted.items():
            data = (private_source / 'audio' / file).read_bytes()
            if hashlib.sha256(data).hexdigest() != sha:
                raise ValueError(f'Private audio changed: {file}')
            (private_target / 'audio' / file).write_bytes(data)
        (private_target / 'tracks.js').write_text(tracks)
        (private_target / 'build-info.json').write_text(json.dumps({
            'branch':'develop/sky-of-listening-v2','commit':args.commit,'tree':tree['sha'],
        },indent=2)+'\n')
        for child in list(output.iterdir()):
            if child.is_dir() and not child.is_symlink():
                shutil.rmtree(child)
            else:
                child.unlink()
        for child in list(staging.iterdir()):
            child.rename(output / child.name)
    print(f'Staged {args.commit} with {len(accepted)} verified private clips.')

if __name__ == '__main__':
    main()
