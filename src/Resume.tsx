import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown';

// import resume from '../public/resume.md?raw';

function Resume() {

    const [markdownContent, setMarkdownContent] = useState("");
    useEffect(() => {
        fetch('../public/resume.md?raw')
        .then((response) => response.text())
        .then((text) => setMarkdownContent(text));
    }, []);

    console.log(markdownContent);
    return (
        <section>
            <ReactMarkdown children={markdownContent} />
        </section> 
    );
}
export default Resume;