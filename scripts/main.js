const root = document.documentElement;
const header = document.getElementsByTagName("header")[0];
const sw = document.getElementById('mySwitch');
const scrollElement = document.getElementsByClassName("scroll")[0]

showScroll = false;

header.style.setProperty('--xp', '50%');
header.style.setProperty('--yp', '50%');

header.addEventListener("pointermove", e => {
    const rect = header.getBoundingClientRect();
    const x = e.clientX - rect.left; // px inside header
    const y = e.clientY - rect.top;  // px inside header

    // Use percent values so the CSS radial-gradient 'at' position is relative
    const xp = ((x / rect.width) * 100).toFixed(1) + '%';
    const yp = ((y / rect.height) * 100).toFixed(1) + '%';
    header.style.setProperty('--xp', xp);
    header.style.setProperty('--yp', yp);
    //console.log(`Mouse position: (${xp}, ${yp})`);
});
if (localStorage.getItem('mySwitchOn') === '1') {
    sw.checked = true;
    document.getElementsByClassName('label-text')[0].textContent = 'Dark Mode';
} else {
    root.setAttribute('data-theme', 'dark');
    document.getElementsByClassName('label-text')[0].textContent = 'Light Mode';
}
sw.addEventListener('change', e => {
  console.log('Switch is', e.target.checked); // true = on
  // Example: save state
  localStorage.setItem('mySwitchOn', e.target.checked ? '1' : '0');
  const theme = e.target.checked ? 'light' : 'dark';
  //console.log('Theme is', theme);
  root.setAttribute('data-theme', theme);
  if (e.target.checked === true) {
    document.getElementsByClassName('label-text')[0].textContent = 'Dark Mode';
  } else {
    document.getElementsByClassName('label-text')[0].textContent = 'Light Mode';
  }
});

function popOut(){
  if(showScroll === false){
    showScroll = true
    const anim = scrollElement.animate(
      [
        { bottom: '-64px'},
        { bottom: '64px'}
      ],
      { duration: 200, easing: 'ease-in-out', fill: 'forwards'}
    );
  }
};

function popIn(){
  if(showScroll === true){
    showScroll = false
    const anim = scrollElement.animate(
      [
        { bottom: '64px'},
        { bottom: '-64px'}
      ],
      { duration: 200, easing: 'ease-in-out', fill: 'forwards'}
    );
  }
};

window.addEventListener("scroll", () => {
  const atBottom = window.scrollY + window.innerHeight >= document.body.scrollHeight-64;
  if (atBottom) {
    popOut()
  }else{
    popIn()
  }
});

scrollElement.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


