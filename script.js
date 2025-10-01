document.getElementById('searchInput').addEventListener('input', function () {
  const query = this.value.toLowerCase();
  const items = document.querySelectorAll('#dataList h2,section');
  const NF = document.getElementById('NF');

  let matchFound = false;

  items.forEach(item => {
    const text = item.textContent.toLowerCase();
    const isMatch = text.includes(query);
    item.style.display = isMatch ? '' : 'none';
    if (isMatch) matchFound = true;
  });

  if (!matchFound) {
    NF.style.display = 'block';
    
    console.log('No matches found');
  }
});
