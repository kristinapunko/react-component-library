import React, { useRef, useState } from 'react';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { FaXmark } from 'react-icons/fa6';
import './Input.css';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  clearable?: boolean;
}

export const Input = ({ clearable = false, type = 'text', ...props }: InputProps) => {
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    const inputType = type === 'password' && isPasswordVisible ? 'text' : type;
  
    const togglePasswordVisibility = () => {
      setIsPasswordVisible((prev) => !prev);
    };
  
    const clearInput = () => {
    if (inputRef.current) {
        inputRef.current.value = '';
        const event = new Event('input', { bubbles: true });
        inputRef.current.dispatchEvent(event);
    }
    };
  
    return (
      <div className="inputWrapper">
        <input
           ref={inputRef}
           type={inputType}
           className="input"
           {...props}
        />
  
        {type === 'password' && (
          <button
            type="button"
            className={` inputButton ${clearable ? "eyeBtnWithX" : "eyeBtn"}`}
            onClick={togglePasswordVisibility}
          >
            {isPasswordVisible ? <FaEyeSlash /> : <FaEye />}
          </button>
        )}
  
        {clearable && (
          <button
            type="button"
            className="inputButton xBtn"
            onClick={clearInput}
          >
            <FaXmark />
          </button>
        )}
      </div>
    );
  };
  