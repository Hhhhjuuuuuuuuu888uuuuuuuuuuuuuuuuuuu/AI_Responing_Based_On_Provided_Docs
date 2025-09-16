function extract() {
            const fileInput = document.getElementById('file');
            const display = document.getElementById('display');
            const file = fileInput.files[0];

            if (!file) {
                display.innerText = "Please select a file.";
                return;
            }

            const reader = new FileReader();
            reader.onload = function () {
                display.innerText = reader.result;
                console.log(reader.result);
                //Dealing with AI
            puter.ai.chat(reader.result, { model: "gpt-5-nano" })
            .then(response => {
                puter.print(response);
     });
            };
            reader.readAsText(file, 'utf8');
        }

    
   