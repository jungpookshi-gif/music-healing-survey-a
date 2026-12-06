"""Create a static GitHub Pages candidate with only reviewed catalogue metadata."""
from pathlib import Path
import argparse
import shutil

parser=argparse.ArgumentParser()
parser.add_argument('target',type=Path)
args=parser.parse_args()
root=Path(__file__).resolve().parent.parent
target=args.target.resolve()
target.mkdir()
for item in sorted(root.rglob('*')):
    rel=item.relative_to(root)
    if not item.is_file() or rel.parts[0] in {'private-preview','tests','tools','.git','.github'}:
        continue
    if item.is_symlink():
        raise ValueError(f'Unexpected link: {rel}')
    permitted=item.suffix in {'.html','.css','.js'} or rel.as_posix()=='.nojekyll'
    release=(rel.parent.as_posix()=='explore/sky/catalogue/release' and item.suffix=='.json')
    if not (permitted or release):
        continue
    output=target/rel
    output.parent.mkdir(parents=True,exist_ok=True)
    shutil.copyfile(item,output)
print(target)
