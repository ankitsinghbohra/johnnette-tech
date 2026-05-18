import React, { useState } from 'react';
import Brochure from './Brochure';

const AskDemo = () => {
    const [isOpen, setIsOpen] = useState(false);
    
    return (
        // Fragment (<>) use kar rahe hain taaki extra div na bane
        <>
            <div className="body-container flex justify-center gap-6">
                <button 
                    className='btn btn-primary' 
                    onClick={(e) => {
                        e.preventDefault(); 
                        setIsOpen(true); 
                    }} 
                > 
                    Brochure 
                </button>
                
                <a href='/contact#contact' className='btn btn-primary'> 
                    Ask for a demo 
                </a>
            </div>

            {/* Modal ko return ke andar hona chahiye */}
            <Brochure isOpen={isOpen} setIsOpen={setIsOpen} />
        </>
    );
};

export default AskDemo;