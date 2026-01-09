$(document).ready(
function ()
{
    // efectos basicos : manipular el display ( el display muestra como vemos el proyecto , width,heinght, opacity
$("#btnHide").click(   //aca se logra que el mensaje se oculte
    function(){
        $("#targetBox").hide(1000); // 1000 ms= 1 seg .. el # indica que es un id o llama al id
    }

);
}
)
    $("#btnShow").click(
    function(){
        $("#targetBox").show("slow");
    }
);
//efectos fading: manipula la opacidad del elemento 
// fade out significa desvanecer
    $("#btnFadeOut").click(
        function(){
            $("#targetBox").fadeOut(1000)// se desvanecera en un seg
        }
    );
    $("#btnFadeIn").click(
        function(){
            $("#targetBox").fadeIn(1000)

        }
    );
    //manipula la altura del elemento hasta llegar a 100%(slideUp) y (slideDown)reduce la altura 
    $("#btnSlideUp").click(
        function(){
            $("#targetBox").slideUp()
        }
    );
    $("#btnSlideDown").click(
        function(){
            $("#targetBox").slideDown(1000)
        }
    );
    //efecto toggle(cambia automaticamente entre slide up y slide down)
    $("#btnToggle").click(
        function(){
            $("#targetBox").toggle(1000)

        }
    );