
/*var form = document.getElementById("appointment_form");
function handleForm(event) { event.preventDefault(); }
form.addEventListener('submit', handleForm);*/

jQuery('#site-book').validate({

    errorClass: 'error1',
    focusInvalid: false,
    errorElement: "div",

    rules: {
        fot_name: "required",
        fot_phone: {
            required: true,
            minlength: 10,
            maxlength: 10,
            number: true

        }

    },

    messages: {

    },


    submitHandler: function (form) {

        //jQuery("input[type=submit]").val('Processing...');
        // jQuery("input[type=submit]").attr("disabled", "disabled");

        var name = jQuery('#fot_name').val();
        var email = jQuery('#fot_email').val();
        var phone = jQuery('#fot_phone').val();
        const payload = {

            name: name,
            phone: phone,
            email: email,
            propertyName: 'Urbanscape Dynasty'
        }

        const url = "https://email-server.urbanscape-dynasty.com/send-mail";
        fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        }).then(
            response => {return response.json()}
        ).then( (res)=>{
            console.log('response' ,res )
            var msg = res;
           if(msg.error==true){
                alert("Error sending mail");
            }
            else{
                alert("Mail sent successfully"); 
            }
        }
        )
        //doument.getElementById("#footer_Enquiry").reset();
        //jQuery("input[type=submit]").val('Submit');
        //jQuery('#replyMsgfot').html('Thank You for your enquiry! One of Our representatives will contact you soon').css({'color':'green'}); 
        $('#site-book')[0].reset();



    }
}); 


jQuery('#enquiry-popup').validate({

    errorClass: 'error1',
    focusInvalid: false,
    errorElement: "div",

    rules: {
        fot_name1: "required",
        fot_phone1: {
            required: true,
            minlength: 10,
            maxlength: 10,
            number: true

        }

    },

    messages: {

    },


    submitHandler: function (form) {

        //jQuery("input[type=submit]").val('Processing...');
        // jQuery("input[type=submit]").attr("disabled", "disabled");

        var name = jQuery('#fot_name1').val();
        var email = jQuery('#fot_email1').val();
        var phone = jQuery('#fot_phone1').val();
        $('#disc-bg').hide();
        const payload = {

            name: name,
            phone: phone,
            email: email,
            propertyName: 'Urbanscape Dynasty'
        }

        const url = "https://email-server.urbanscape-dynasty.com/send-mail";
        fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        }).then(
            response => {return response.json()}
        ).then( (res)=>{
            console.log('response' ,res )
            var msg = res;
           if(msg.error==true){
                alert("Error sending mail");
               
            }
            else{
                alert("Mail sent successfully"); 
            }
        }
        )
        //doument.getElementById("#footer_Enquiry").reset();
        //jQuery("input[type=submit]").val('Submit');
        //jQuery('#replyMsgfot').html('Thank You for your enquiry! One of Our representatives will contact you soon').css({'color':'green'}); 
        $('#enquiry-popup')[0].reset();



    }
}); 
