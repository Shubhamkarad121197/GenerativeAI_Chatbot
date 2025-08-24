import ChatbotIcon from "./components/chatbotIcon";
import ChatMessage from './components/chatMessage';
import {useState,useRef,useEffect} from 'react'
import ChatForm from "./chatform";
const app = () => {

  const [chatHistory,setChatHistory]=useState([])
  const [showChatbot,setShowChatbot]=useState(false)
  const chatBodyRef=useRef()

  const updateHistory=(text)=>{
    setChatHistory(prev=>[...prev.filter(msg=>msg.text!=='Thinking...'),{role:'model',text}]);
  }



  const generateBotResponse= async(history)=>{

    history=history.map(({role,text})=>({role,parts:[{text}]}))
    const requestOption={
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({contents:history})
    }

    try{
      const response= await fetch(import.meta.env.VITE_API_URL,requestOption)
      const data =await response.json();
      if(!response.ok) throw new Error(data.error.message||'Something went wrong');
      console.log(data)
      const apiResponse=data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g,"$1").trim();
      updateHistory(apiResponse)
    }
    catch(error){
      console.error(error)
    }
  }

  useEffect(()=>{
    chatBodyRef.current.scrollTo({top:chatBodyRef.current.scrollHeight,behaviour:"smooth"})
  },[chatHistory])
  return (
    <div className={`container ${showChatbot?"show-chatbot":""}`}>
      <button id='chatbot-toggler' onClick={()=>setShowChatbot(prev=>!prev)}>
        <span className="material-symbols-rounded">
        mode_comment
      </span>
      
      </button>
      <div className="chatbot-popup">
        {/* chatbot header */}
        <div className="chatbot-header">
          <div className="header-info">
            <ChatbotIcon />
            <h2 className="logo-text">Chatbot</h2>
           
          </div>
           <button className="material-symbols-rounded">keyboard_arrow_down</button>
        </div>
        {/* Chatbot body */}
        <div ref={chatBodyRef} className="chatbot-body">
          <div className="message bot-message">
             <ChatbotIcon />
             <p className="message-text">
              Hey there! I'm your AI assistant. How can I help you today?
             </p>
          </div>

          {/* Render chatHistory Dynamically */}
          {chatHistory.map((chat,index)=>(
            <ChatMessage key={index} chat={chat}/>
          ))}
          
        </div>

        {/* Chat-footer */}
        <div className="chatbot-footer">
          <ChatForm  chatHistory={chatHistory} setChatHistory={setChatHistory} generateBotResponse={generateBotResponse}/>
        </div>
      </div>
    </div>
  );
};

export default app;
