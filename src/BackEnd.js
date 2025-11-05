    function socialmedia(){
        var choice = document.getElementById("domo").value;
        if(choice == 'Tamil'){
            window.location.href="https://www.instagram.com";
        }
        else if(choice == 'English'){
            window.location.href="https://www.facebook.com";
        }
        else if(choice == 'Malayalam'){
            window.location.href="https://www.x.com";
        }
    }

    function goToPage(page){
            if(page){
                window.location.href=page;
            }
    }