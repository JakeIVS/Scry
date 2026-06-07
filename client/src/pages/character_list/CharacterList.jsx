import React from 'react';
import { useQuery } from 'convex/react';
import CharacterCard from './CharacterCard';
import { api } from '../../../convex/_generated/api';

function CharacterList() {
  const characters = useQuery(api.characters.listMine);

  return (
    <div className="h-full w-full bg-gradient-to-t from-n-light to-n-dark">
      <h1 className="pt-6 text-center font-serif text-3xl font-bold">
        Your Characters
      </h1>
      <div className=" mx-[10%] grid grid-cols-1 gap-x-8 gap-y-3 pt-10 md:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {characters?.map(char => {
          return (
            <CharacterCard
              name={char.name}
              id={char._id}
              key={char._id}
              level={char.level}
              characterClass={char.characterClass}
              campaign={char.campaignId}
              image={char.imageUrl}
              race={char.race}
            />
          );
        })}
      </div>
    </div>
  );
}

export default CharacterList;
