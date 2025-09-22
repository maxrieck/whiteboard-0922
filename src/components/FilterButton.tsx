import React from 'react'

interface FilterButtonProps {
    category: string;
    setCategory: (category: string) => void;
}

const FilterButton: React.FC<FilterButtonProps> = ({ category, setCategory }) => {

    const codes = ['Python','HTML','React']

  return (
    <div>
        {codes.map((code:string, index:number) => (
            <button key={index}
            value={category}
            onClick={() => setCategory(code)}
            >{code}</button>
        ))}

        <button onClick={() => setCategory('')}>RESET</button>
    </div>
  )
}

export default FilterButton