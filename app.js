// JS Codes
// 0 - paper 1 - rock 2 - scissors
const choiceButtons = document.querySelectorAll('.choice-btn');
const first_player = document.querySelector('.first_player');
const second_player = document.querySelector('.second_player');
const result = document.querySelector(".result");

const images = ['./img/paper.png', './img/rock.png', './img/scissors.png'];

choiceButtons.forEach(button => {
    button.addEventListener('click', () => {
        const first_choice = parseInt(button.getAttribute('data-choice'));
        const second_random_number = Math.round(Math.random() * 2);
        
        // Set images based on choices
        first_player.setAttribute('src', images[first_choice]);
        second_player.setAttribute('src', images[second_random_number]);
        
        // Determine result
        if (first_choice === second_random_number) {
            result.textContent = "Draw!";
        } else if (
            (first_choice === 0 && second_random_number === 1) || // paper beats rock
            (first_choice === 1 && second_random_number === 2) || // rock beats scissors
            (first_choice === 2 && second_random_number === 0)    // scissors beats paper
        ) {
            result.textContent = 'first player wins!';
        } else {
            result.textContent = 'second player wins!';
        }
    });
});


console.log('sorry guys i forgot to add images')
