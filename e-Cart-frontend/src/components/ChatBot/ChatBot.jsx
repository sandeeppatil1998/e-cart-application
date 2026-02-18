import React, { useRef, useState } from "react";
import axios from "axios";
import "./ChatBot.css";
import Draggable from "react-draggable";

const ChatBot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMassages] = useState([]);
  const [input, setInput] = useState("");

  const nodeRef = useRef(null);

  const toggleChat = () => {
    setIsOpen(!isOpen);
  };

  const addMessages = (sender, text) => {
    setMassages(messages => [...messages, { sender, text }]);
  };

  const handleOptionClick = async(option) =>{
    addMessages('user', option);

    if(option === 'Last Order'){
      try{

        const res = await axios.get('http://localhost:8080/api/v1.0/orders/latest', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        if(res.data.length > 0){
          const last = res.data[0];
          addMessages('bot', `The last order was placed on ${last.createdAt} and the total amount is ${last.totalAmount}`);
        }else{
          addMessages('bot', 'No orders found');
        }
      }catch(error){
        addMessages("bot", "failed to fetch the orders")
      }
    }

    if(option === 'Latest Orders'){
      try{
        const res = await axios.get('http://localhost:8080/api/v1.0/orders/latest', {
          headers: {
            'Authorization': `Bearer ${localStorage.getItem('token')}`
          }
        });
        addMessages('bot', `Latest orders: ${res.data.map(o => o.orderId).join(", ")}`);
      }catch(error){
        addMessages("bot", "failed to fetch the orders")
      }
    }
  }



  return (
    <Draggable nodeRef={nodeRef} handle=".chatbot-icon">
      <div ref={nodeRef} className="chatbot-container">
        <div className="chatbot-icon" onClick={toggleChat}>
          🤖
        </div>
        {isOpen && (
          <div className="chatbot-window">
          <div className="chatbot-header">Assistant</div>
            <div className="chatbot-messages">
              {messages.map((msg, index) => (
                <div key={index} className={`message ${msg.sender}`}>
                  {msg.text}
                </div>
              ))}
            </div>
            <div className="chatbot-options">
              <button onClick={() => handleOptionClick('Last Order')}>Last Order</button>
              <button onClick={() => handleOptionClick('Latest Orders')}>Latest Orders</button>
            </div>
            {/* <div className="chatbot-input">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask me something..."
              />
              <button onClick={sendMessage}>Send</button>
            </div> */}
          </div>
        )}
      </div>
    </Draggable>
  );
};

export default ChatBot;
