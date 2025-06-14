function toggleMenu(){
    const menu = document.querySelector(".navLinks2");
    const icon = document.querySelector(".burgerIcon");

    menu.classList.toggle("open");
    icon.classList.toggle("open");
}

function downloadFile() {
  const link = document.createElement('a');
  link.href = 'file/CV_Hilario.pdf'; // make sure this path is correct
  link.download = 'CV_Hilario.pdf';   // the name the file will be saved as
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}