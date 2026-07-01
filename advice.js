const getAdvice = document.getElementById('advice');

getAdvice.addEventListener("click", getData);

getData();

async function getData() {

    try {
        const response = await fetch('https://api.adviceslip.com/advice');


        if (!response.ok) {
            throw new Error("Could not fetch resource");
        }

        const data = await response.json();

        const textAdvice = data.slip.advice;
        const numberAdvice = data.slip.id;
        
        const textElement = document.getElementById('advicetext');

        document.getElementById('adviceNumber').innerText = numberAdvice;
        textElement.innerText = textAdvice;
        
    } catch(error) {
        console.error(error);
    }
}