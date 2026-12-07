$(window).ready(function(){
    alert('It is working!!!');
});

$('btn').click(function(){
    console.log($('#h1').text());
    $('#h1').text('Ky eshte grupi');
});

$('#btn2').on('click' , function(){
    console.log('Second button is clicked');
});


$('#myDiv').click(function(){
    $(this).addClass('Clicked');
})

.find('span')
.attr('title', 'Hover over me');

$("#btn3").click(function(){
    // $(".hidden").show();
    // $(".hidden").show(300);
    $(".hidden").show('slow');
});

$('square').click(function(){
    $('square').animate({
    'width': '200px'
    'height': '200px'
    )};
)


