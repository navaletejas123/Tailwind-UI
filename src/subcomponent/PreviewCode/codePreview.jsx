import { create } from "zustand";
import { Highlight } from "prism-react-renderer";


import Hero from "../../components/marketing/sections/heroes/simple_centered_with_background_image";

const useStore = create((set, get) => ({
  lang: "javascript",
  setLang: (lang) => set(() => ({ lang })),
  getCode: () => Hero,
}));

export default function CodePreview() {
  const { lang, setLang, getCode } = useStore();
  const code = getCode();

  console.log("CodePreview => " , code)

  return (
    <Highlight code={code} language="tsx" theme={undefined}>
      {({ className, style, tokens, getLineProps, getTokenProps }) => (
        // define how each line is to be rendered in the code block,
        // position is set to relative so the copy button can align to bottom right
        <pre className={className} style={{ ...style, position: "relative" }}>
          {tokens.map((line, i) => (
            <div key={i} {...getLineProps({ line, key: i })}>
              {line.map((token, key) => (
                <span key={key} {...getTokenProps({ token, key })} />
              ))}
            </div>
          ))}
          <div className="snippet-container">
         
        
          </div>
        </pre>
      )}
    </Highlight>
  );
}
