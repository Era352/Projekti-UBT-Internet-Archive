function triggerPulse(){
    document.body.classList.toggle('aero-boost')
}

function filterTech(category, clickedBtn){
    document.querySelectorAll('.filter-btn').forEach(btn=>btn.classList.remove('active'));
    clickedBtn.classList.add('active');

    const cards = document.querySelectorAll('.aero-card');
    cards.forEach(card => {
        if(category === 'all' || card.dataset.category === category){
            card.style.display = 'block';
        }else{
             card.style.display = 'none';
        }
    });
}