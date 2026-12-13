function triggerFlash(){
    const flash = document.getElementById('flashOverlay');
    flash.classList.add('active');
    setTimeout(()=>{
        flash.classList.remove('active');
    }, 80);
}

function filterLooks(category, clcikedBtn){
    document.querySelectorAll('.filter-btn').forEach(btn=>btn.classList.remove('active'));
    clcikedBtn.classList.add('active');
}

const cards = document.querySelectorAll('.look-card');
cards.forEach(card=>{
    if(category === 'all' || card.dataset.category === category){
        card.style.display = 'block';
    }else{
         card.style.display = 'display';
    }
});