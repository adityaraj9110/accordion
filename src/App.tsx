import { useEffect, useState } from 'react';

import './App.css';

type AccordiionData = {
  id: number;
  title: string;
  description: string;
};
type AccordionConfig = {
  [key in string]: boolean;
};
const accordionData: AccordiionData[] = [
  {
    id: 1,
    title: 'What is your name?',
    description: 'My Name Is Aditya Raj',
  },
  {
    id: 2,
    title: 'What do you do?',
    description: 'I am a software engineer',
  },
];

function App() {
  const [accordionConfig, setAccordionConfig] = useState<AccordionConfig>({});

  const handleClick = (title: string) => {
    setAccordionConfig((prev) => {
      return {
        ...prev,
        [title]: !prev[title],
      };
    });
  };

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {accordionData.map(({ id, description, title }) => {
        return (
          <div
            key={id}
            style={{
              borderBottom: '1px solid #0000001A',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <h5
                style={{
                  textAlign: 'left',
                  marginLeft: '4px',
                }}
              >
                Ques: {title}
              </h5>
              <button
                style={{
                  width: '50px',
                  height: '20px',
                  marginRight: '4px',
                }}
                onClick={() => handleClick(title)}
              >
                {accordionConfig[title] ? 'Close' : 'Open'}
              </button>
            </div>

            <div
              style={{
                maxHeight: accordionConfig[title] ? '200px' : '0px',
                overflow: 'hidden',
                transition: 'all 0.5s ease-in-out',
              }}
            >
              <p
                style={{
                  textAlign: 'left',
                  marginLeft: '4px',
                }}
              >
                Ans: {description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default App;
