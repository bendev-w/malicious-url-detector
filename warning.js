const params = new URLSearchParams(window.location.search);
const url = params.get('original');

document.getElementById('proceed').addEventListener('click', () => {
    console.log(url)
  window.location.href = url;
});