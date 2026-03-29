const buttons = document.querySelectorAll('.button');
buttons.forEach( function(button) {
    button.addEventListener('click', function(colorID) {
        const color = colorID.target.id; 
        switch(color) {
            case 'grey':
                document.body.style.backgroundColor = colorID.target.id;
                break;
            case 'white':
                document.body.style.backgroundColor = colorID.target.id;
                break;
            case 'blue':
                document.body.style.backgroundColor = colorID.target.id;
                break;
            case 'yellow':
                document.body.style.backgroundColor = colorID.target.id;
                break;
        }
    });
});