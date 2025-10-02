const question = document.querySelector(".question");
const gif = document.querySelector(".gif");
const yesBtn = document.querySelector(".yes-btn");
const noBtn = document.querySelector(".no-btn");

yesBtn.addEventListener("click", () => {
    question.innerHTML = "Am comming now!!!!";
    gif.src = "https://imgs.search.brave.com/wtR6kBTEjmekcA4c2TNgSWZhJ18jAKSGqJJmD3PmBnI/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9wcmV2/aWV3LnJlZGQuaXQv/c3Rhci1yYWlsLWdv/dC1hbWJhdHVrYW0t/dXBkYXRlLXYwLXd3/d29jbzZ1Z205YjEu/cG5nP2F1dG89d2Vi/cCZzPTdmMTkxYWI3/YWQ2YTg4N2Y5Njdm/NzQ3MDEwOTJkNDYw/ZDE3MmM5OGQ";
});

noBtn.addEventListener("mouseover", () => {
    const noBtnRect = noBtn.getBoundingClientRect();
    const maxX = window.innerWidth - noBtnRect.width;
    const maxY = window.innerHeight - noBtnRect.height;

    const randomX = Math.floor(Math.random() * maxX);
    const randomY = Math.floor(Math.random() * maxY);

    noBtn.style.left = randomX + "px";
    noBtn.style.top = randomY + "px";
});
