import React, { useCallback, useMemo, useState } from "react";
// React-с useState, useCallback, useMemo hook-уудыг ашиглана

import Counter from "./components/Counter";
// Counter child component import

import UserList from "./components/UserList";
// UserList child component import

export default function App() {
  console.log("🔥 App render");
  // App component render болох бүрд console дээр гарна

  const [count, setCount] = useState(0);
  // count = counter-ийн тоо
  // setCount = count-г өөрчлөх функц

  const [users, setUsers] = useState(["Batsuuri"]);
  // users = хэрэглэгчдийн массив
  // setUsers = шинэ user нэмэх / өөрчлөх

  const [dark, setDark] = useState(false);
  // dark = theme state (light/dark toggle хийх)
  // энэ нь child-г unnecessary render хийх эсэхийг шалгах тест state

  // ✅ useCallback: incrementCounter функцийн reference-г хадгалж тогтвортой болгоно
  const incrementCounter = useCallback(() => {
    setCount((prev) => prev + 1);
    // өмнөх count дээр +1 нэмээд шинэ state болгоно
  }, []);
  // [] dependency хоосон учраас энэ функц 1 л удаа үүснэ
  // дараа нь App render болоход дахиж шинэ function үүсэхгүй

  // ✅ useCallback: addUser функцийн reference-г хадгална
  const addUser = useCallback(() => {
    setUsers((prev) => [...prev, `User ${prev.length + 1}`]);
    // өмнөх users массив дээр шинэ user нэмээд шинэ массив үүсгэнэ
  }, []);
  // [] => App дахин render болсон ч addUser функц өөрчлөгдөхгүй

  // ❌ Heavy computation хийдэг функц
  const expensiveCalculation = (n) => {
    console.log("⚡ Heavy calculation running...");
    // энэ нь зөвхөн тооцоолол ажиллах үед харагдана

    let total = 0;
    // total хувьсагч эхлүүлж байна

    for (let i = 0; i < 50_000_000; i++) {
      total += i % 10;
      // зориуд удаан loop хийж байгаа (demo)
      // i-г 10-т хуваахад үлдэгдэл нэмнэ
    }

    return total + n * 1000;
    // эцсийн утга буцаана (n = user-ийн тоо)'l;
  };

  // ✅ useMemo: heavy calculation-ийг cache хийнэ
  const heavyResult = useMemo(() => {
    return expensiveCalculation(users.length);
    // users.length өөрчлөгдөх үед л expensiveCalculation дахин ажиллана
  }, [users.length]);
  // dependency = users.length
  // users нэмэгдэхгүй бол heavyResult дахиж бодохгүй

  return (
    <div
      className={`${dark ? "bg-zinc-900 text-white" : "bg-white text-zinc-900"
        } min-h-screen`}
    // Tailwind: dark=true бол хар background, false бол цагаан background
    >
      <div className="max-w-2xl mx-auto p-6">
        {/* төвд байрлуулах, max өргөн, padding */}

        <h1 className="text-3xl font-bold mb-2">
          React Memoization Demo
        </h1>

        <p className="text-sm text-zinc-500 mb-6">
          react.memo + useCallback + useMemo
        </p>

        <button
          onClick={() => setDark((prev) => !prev)}
          // dark state-г toggle хийнэ
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700 transition mb-6"
        >
          Toggle Theme
        </button>

        <div className="p-4 rounded-xl border border-zinc-200 mb-6">
          <p className="text-lg font-semibold">
            Heavy Result:{" "}
            <span className="text-indigo-600">{heavyResult}</span>
            {/* useMemo-ийн cache хийсэн үр дүн */}
          </p>

          <p className="text-sm text-zinc-500 mt-1">
            Heavy calculation зөвхөн user нэмэх үед ажиллана.
          </p>
        </div>

        {/* Child components */}
        <Counter count={count} incrementCounter={incrementCounter} />
        {/* Counter component-д count болон incrementCounter дамжуулж байна */}

        <UserList users={users} addUser={addUser} />
        {/* UserList component-д users болон addUser дамжуулж байна */}
      </div>
    </div>
  );
}