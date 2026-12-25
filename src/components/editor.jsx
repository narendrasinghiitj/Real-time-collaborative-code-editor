import React, { useEffect, useRef } from 'react'
import Codemirror from 'codemirror'
import 'codemirror/lib/codemirror.css'
import 'codemirror/theme/liquibyte.css'
import 'codemirror/mode/javascript/javascript.js'
import 'codemirror/addon/edit/closetag.js'
import 'codemirror/addon/edit/closebrackets.js'
import ACTIONS from '../Actions'

const Editor = ({socketRef, roomId, onCodeChange}) => {
    const editorRef = useRef(null);
    useEffect(() => {
        async function init(){
            const editorInstance = Codemirror.fromTextArea(document.getElementById('realtimeEditor'), {
                mode: {name: 'javascript', json: true },
                theme: 'liquibyte',
                autoCloseTags: true,
                autoCloseBrackets: true,
                lineNumbers: true,
            });
            editorRef.current = editorInstance;
            editorRef.current.on('change', (instance, changes)=>{
                const {origin} = changes;
                const code = instance.getValue();
                onCodeChange(code);
                if(origin !== 'setValue'){
                    socketRef.current.emit(ACTIONS.CODE_CHANGE, {
                        roomId,
                        code,
                    });
                }
            });
            editorInstance.setValue(
                `welcome to makeyourcode:)
                function() {
                    print("hello");
                }
                checkout features:`
            )
        }
        init();
    }, []);

    useEffect(() => {
        if(socketRef.current){
            socketRef.current.on(ACTIONS.CODE_CHANGE, ({code}) =>{
                if(code!==null){
                    editorRef.current.setValue(code);
                }
            });
        }
        return () => {
            socketRef.current.off(ACTIONS.CODE_CHANGE);
        };
    }, [socketRef.current]);
    return <textarea id="realtimeEditor"></textarea>
}

export default Editor;