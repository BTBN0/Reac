import React, { memo, useRef } from "react";
// memo = react.memo ашиглах
// useRef = render count хадгалах

function Counter({ count, incrementCounter }) {
    console.log("🟦 Counter render");
    // Counter render болох бүрд console дээр гарна

    const renderCount = useRef(0);
    // useRef нь component render болох болгонд value нь хадгалагддаг
    // state шиг re-render хийхгүй

    renderCount.current++;
    // renderCount.current = хэд дэх render вэ гэдгийг тоолж байна

    return (
        <div className="p-4 rounded-xl border border-blue-500 mb-4">
            <h2 className="text-xl font-bold mb-2">Counter</h2>

            <p className="mb-1">
                Count: <span className="font-semibold">{count}</span>
                {/* count-г дэлгэц дээр харуулна */}
            </p>

            <p className="text-sm text-zinc-500 mb-3">
                Render Count: {renderCount.current}
                {/* хэдэн удаа render болсон тоо */}
            </p>

            <button
                onClick={incrementCounter}
                // button дарахад App дээрх incrementCounter ажиллана
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition"
            >
                + Add Counter
            </button>
        </div>
    );
}

export default memo(Counter);
// ✅ react.memo ашигласнаар
// props (count, incrementCounter) өөрчлөгдөөгүй үед
// Counter дахиж render хийхгүй
