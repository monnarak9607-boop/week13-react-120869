import { useState } from "react"

function CouterHook() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        document.title = `กดไปเเล้ว ${count} ครั้ง ;
    }, [count]);

    return (
        <div>
            <button>
             กด: {count}
            </button>
        </div>
    );
    }