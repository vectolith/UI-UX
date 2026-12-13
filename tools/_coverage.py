import glob, os

specs = sorted(os.path.basename(p).replace('.component.json', '') for p in glob.glob('specs/components/*.json'))
and_src = open('packages/android/src/main/kotlin/com/vectolith/uiux/Components.kt').read()
web_src = open('packages/web-components/src/index.js').read()

def camel(s):
    return 'VL' + ''.join(w.capitalize() for w in s.split('-'))

def webc(s):
    return 'Vl' + ''.join(w.capitalize() for w in s.split('-'))

print(f"{'spec':14} {'android':8} {'web':8}")
for s in specs:
    a = ('fun ' + camel(s)) in and_src
    w = ('class ' + webc(s)) in web_src
    print(f"{s:14} {'yes' if a else 'MISSING':8} {'yes' if w else 'MISSING':8}")
