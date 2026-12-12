"""Enable the optional module on HTTPS Pages only, never on local file opens."""
def hosted(page):
    return page.replace('</head>', '''<meta name="referrer" content="no-referrer">
<script type="module">
if (location.protocol === 'https:' || ['localhost','127.0.0.1'].includes(location.hostname)) {
 const link=document.createElement('link');
 link.rel='stylesheet';link.href='endorse/ui.css';document.head.append(link);
 import('./endorse/ui.js').catch(()=>console.warn('Optional endorsements unavailable.'));
}
</script></head>''',1)
