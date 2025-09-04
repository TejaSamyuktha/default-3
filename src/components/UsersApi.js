import { useState } from "react";

export default function PrefixChecker() {
  const [keywords, setKeywords] = useState("");
  const [results, setResults] = useState([]);

  async function checkPrefixes() {
    const res = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await res.json();

    // filter users whose name starts with (or includes) the keyword
    const matchedUsers = data.filter((user) =>
      user.name.toLowerCase().includes(keywords.toLowerCase())
    );

    setResults(matchedUsers);
  }

  return (
    <div className="p-6 max-w-xl mx-auto text-white bg-black min-h-screen">
      <h1 className="text-2xl font-bold mb-4">userslist</h1>

      <div className="flex gap-2">
        <input
          type="text"
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)}
          placeholder="Enter name to check"
          className="border p-2 rounded w-full text-black"
        />
        <button
          onClick={checkPrefixes}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Check
        </button>
      </div>

      {results.length > 0 ? (
        <table className="mt-6 w-full border-collapse border border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-black">
              <th className="border p-2">Name</th>
              <th className="border p-2">Email</th>
              <th className="border p-2">Phone</th>
            </tr>
          </thead>
          <tbody>
            {results.map((user) => (
              <tr key={user.id}>
                <td className="border p-2">{user.name}</td>
                <td className="border p-2">{user.email}</td>
                <td className="border p-2">{user.phone}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        keywords && (
          <p className="mt-4 text-red-400">No users found for "{keywords}"</p>
        )
      )}
    </div>
  );
}
