console.log("email extention succcesfully loaded!");

//4
function getEmailContent(){ 
    const selectors=[
        '.h7',
        '.a3s.aiL',
        'gmail_quote',
        '[role="presentation"]'
    ];

    for (const selector of selectors) {
        const content=document.querySelector(selector);
        if(content){
            return content.innerText.trim();
        }
    }
        return '';
    }

//3
function findComposeToolbar(){ 
    const selectors=[
        '.btC',
        '.aDh',
        '[role="toolbar"]',
        '.gU.Up'
    ];

    for (const selector of selectors) {
        const toolbar=document.querySelector(selector);
        if(toolbar){
            return toolbar;
        }
        return null;
    }
}
//4
function createAIbutton(){
    const button= document.createElement('div');
    button.className='T-I J-J5-Ji aoO v7 T-I-atl L3';
    button.style.marginRight='8px';
    button.innerHTML='AI Reply';
    button.setAttribute('role','button');
    button.setAttribute('data-tooltip','generate AI Reply');
    return button;


}
//2
function injectButton() {
    const existingButton =document.querySelector('.ai-reply-button');
    if(existingButton) existingButton.remove();

    const toolbar=findComposeToolbar();
    if(!toolbar){
        console.log("Toolbar not Found");
        return;

    }
    console.log("found Toolbar, creating AI button");
    const button=createAIbutton();
    button.classList.add('ai-reply-button');

    button.addEventListener('click', async() =>{
     try {
        button.innerHTML='Generating...';
        button.disabled=true;

        const emailContent = getEmailContent();
        const response=await fetch('http://localhost:8080/api/email/generate',{
            method:'POST',
            headers:{
                'Content-Type' : 'application/json',
            },
            body: JSON.stringify({
                emailContent:emailContent,
                tone:"professional"
            })

        });

        if(!response.ok){
            throw new Error('API Request Failed');
        }
        const generatedReply=await response.text();
        const composeBox=document.querySelector('[role="textbox"][g_editable="true"]');
        
        if(composeBox){
            composeBox.focus();
            document.execCommand('insertText',false,generatedReply);
        }
        else{
            console.error('compose box is not found')
        }
     } catch (error) {
        console.error(error);
        alert('Failed to generate reply');
     }
     finally{
        button.innerHTML='AI Reply';
        button.disabled=false;

     }


    });

    toolbar.insertBefore(button, toolbar.firstChild);


    
}
//1
const observer = new MutationObserver((mutations)=>{
    // console.log("OBSERVER FIRED, mutation count:", mutations.length);
    for(const mutation of mutations) {
        // console.log("mutation type:", mutation.type, mutation.target, mutation.addedNodes);
        const addedNodes=Array.from(mutation.addedNodes);
        //  if (addedNodes.length > 0) {
        //     console.log("Mutation detected, added nodes:", addedNodes);
        // }// error check
        const hasComposeElements= addedNodes.some(node =>
            node.nodeType == Node.ELEMENT_NODE && 
            (node.matches('.aDh,.btC,[role="dialog"]')|| node.querySelector('.aDh,.btC,[role="dialog"]'))
        );

        if(hasComposeElements){
            console.log("Compose window detected");
            setTimeout(injectButton,500);
        }
    }
});

observer.observe(document.body,{
    childList : true,
    subtree:true
}) 
