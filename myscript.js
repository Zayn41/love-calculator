const maleBtn1 = document.querySelector("#male-btn1");
const femaleBtn1 = document.querySelector("#female-btn1");
const maleBtn2 = document.querySelector("#male-btn2");
const femaleBtn2 = document.querySelector("#female-btn2");
const firstName = document.querySelector("#first-name");
const secondName = document.querySelector("#second-name");
const percentageText = document.querySelector("#percentage");
const message = document.querySelector("#message");
const calculateBtn = document.querySelector("#calculate-btn");

const checkInputs = () => {
    if(firstName.value.trim() && secondName.value.trim()) {
        calculateBtn.disabled = false;
    } else {
        calculateBtn.disabled = true;
    }
};

firstName.addEventListener("input", checkInputs);
secondName.addEventListener("input", checkInputs);

maleBtn1.addEventListener("click", () => {
    if(!maleBtn1.classList.contains("checked")) {
        maleBtn1.classList.toggle("checked");
        firstName.classList.remove("border1");
        femaleBtn1.classList.remove("checked");
    } 
});

femaleBtn1.addEventListener("click", () => {
    if(!femaleBtn1.classList.contains("checked")) {
        femaleBtn1.classList.toggle("checked");
        firstName.classList.add("border1");
        maleBtn1.classList.remove("checked"); 
    }
});

maleBtn2.addEventListener("click", () => {
    if(!maleBtn2.classList.contains("checked")) {
        maleBtn2.classList.toggle("checked");
        secondName.classList.add("border2");
        femaleBtn2.classList.remove("checked");
    }
});

femaleBtn2.addEventListener("click", () => {
    if(!femaleBtn2.classList.contains("checked")) {
        femaleBtn2.classList.toggle("checked");
        secondName.classList.remove("border2");
        maleBtn2.classList.remove("checked");
    }
});

const isLetter = (character) => {
    return  /^[a-zA-Z]$/.test(character);
};

const calaculateLovePercentage = () => {
    percentageText.text = "";
    message.textContent = "";

    const yourName = firstName.value.toLowerCase().trim();
    const partnerName = secondName.value.toLowerCase().trim();

    const combined = yourName + partnerName;
    const countMap = {};

    for(let ch of combined) {
        if(isLetter(ch)) {
            countMap[ch] = (countMap[ch] || 0) + 1;
        }
    }

    let sequence = [];
    sequence = Object.values(countMap);

    while(sequence.length > 2) {
        let newSeq = [];
        let left = 0, right = sequence.length - 1;
        while(left <= right) {
            if(left === right) {
                newSeq.push(sequence[left]);
            } else {
                let sum = sequence[left] + sequence[right];
                if(sum >= 10) {
                    newSeq.push(Math.floor(sum / 10));
                    newSeq.push(sum % 10);
                } else {
                    newSeq.push(sum);
                }
            }
            left++;
            right--;
        }
        sequence = newSeq;
    }

    const percentage = sequence.length === 2 ? sequence[0] * 10 + sequence[1] : sequence[0];
    percentageText.textContent = `Love Percentage: ${percentage}%`;
    const messageText = getMessage(percentage);
    message.textContent = messageText;

    firstName.value = "";
    secondName.value = "";
    calculateBtn.disabled = true;
    firstName.focus();

};

const getMessage = (percentage) => {
    if(percentage >= 90) {
        return "💖 A match made in heaven! Perfect couple 😍";
    } else if(percentage >= 70) {
        return "💕 Strong connection, love is in the air!";
    } else if(percentage >= 50) {
        return "😊 Good bond, with a little effort it’ll be great!";
    } else if(percentage >= 30) {
        return "😅 There’s potential, but needs understanding.";
    } else {
        return "💔 Oops… maybe better as friends.";
    }
};

calculateBtn.addEventListener("click", calaculateLovePercentage);

