document.addEventListener('DOMContentLoaded', () => {
    const likeBtn = document.querySelector('.btn-like');
    const dislikeBtn = document.querySelector('.btn-dislike');
    const cardStack = document.querySelector('.card-stack');

    let cards = Array.from(cardStack.querySelectorAll('.tinder-card')).reverse();

    function updateCardStack() {
        cards.forEach((card, index) => {
            card.style.zIndex = cards.length - index;
            if (index === 0) { 
                card.style.transform = 'translateY(0) scale(1)';
                card.style.opacity = '1';
                card.classList.add('card--is-top');
            } else if (index === 1) { 
                card.style.transform = 'translateY(10px) scale(0.95)';
                card.style.opacity = '0.9';
                card.classList.remove('card--is-top');
            } else if (index === 2) { 
                card.style.transform = 'translateY(20px) scale(0.9)';
                card.style.opacity = '0.8';
                card.classList.remove('card--is-top');
            } else { 
                card.style.transform = 'translateY(30px) scale(0.85)';
                card.style.opacity = '0';
                card.classList.remove('card--is-top');
            }
        });
    }

    function swipe(direction) {
        if (cards.length === 0) {
            console.log('No more cards!');
            return;
        }

        const topCard = cards[0];
        
        topCard.classList.add(direction === 'like' ? 'swiped-right' : 'swiped-left');
        topCard.classList.remove('card--is-top');

        topCard.addEventListener('animationend', () => {
            topCard.remove();
            cards.shift(); 
            updateCardStack();
            if (cards.length === 0) {
                const noMoreCardsMessage = document.createElement('h2');
                noMoreCardsMessage.textContent = 'Анкет більше немає 😔';
                noMoreCardsMessage.style.textAlign = 'center';
                noMoreCardsMessage.style.marginTop = '50px';
                noMoreCardsMessage.style.color = 'var(--light-text)';
                cardStack.appendChild(noMoreCardsMessage);
            }
        }, { once: true });
    }

    likeBtn.addEventListener('click', () => swipe('like'));
    dislikeBtn.addEventListener('click', () => swipe('dislike'));

    updateCardStack(); 
});