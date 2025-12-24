"use client";
import { useRouter, useSearchParams } from "next/navigation";

const InputSearch = () => {
  const router = useRouter();
  const params = useSearchParams();

  const handleSubmit = (e) => {
    e.preventDefault();
    const value = e.target.search.value.trim();

    const newParams = new URLSearchParams(params.toString());

    if (value) {
      newParams.set("search", value);
    } else {
      newParams.delete("search");
    }

    router.push(`?${newParams.toString()}`);
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        name="search"
        defaultValue={params.get("search") || ""}
        className="px-3 py-2 border-2 rounded w-80"
        type="text"
        placeholder="Enter Food name"
      />
      <button className="px-4 py-2 bg-yellow-500 text-black rounded">
        Search
      </button>
    </form>
  );
};

export default InputSearch;
