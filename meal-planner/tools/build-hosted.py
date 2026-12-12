"""Build the single-file hosted page: python3 tools/build-hosted.py <out.html> (run from meal-planner/)."""
import re, sys
html = open('index.html').read()
head = html[html.index('<head>'):html.index('</head>')]
body = html[html.index('<body>') + 6:html.index('</body>')]
inline = lambda m: '<script>\n' + open(m.group(1)).read() + '\n</script>'
head_js = ''.join(inline(m) for m in re.finditer(r'<script src="([^"]+)"></script>', head))
body = re.sub(r'<script src="([^"]+)"></script>', inline, body)
body = body.replace('<a id="downloadBackup" class="btn" download="meal-planner-backup.json">Download file</a>', '<a id="downloadBackup" hidden></a>')
body = body.replace("Copy it and save it somewhere safe, or download it as a file. To restore it, use <em>Restore backup</em> and choose the saved file.", "Copy it and save it as a .json file somewhere safe. To restore it, use <em>Restore backup</em> and choose that file.")
open(sys.argv[1], 'w').write('<title>Meal Planner</title>\n<style>\n' + open('styles.css').read() + '\n</style>\n' + head_js + '\n' + body)
