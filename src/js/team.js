class Character {
  constructor(name, level, health) {
    this.name = name;
    this.level = level;
    this.health = health;
  }
}

class Team {
  constructor() {
    this.members = new Set();
  }

  add(character) {
    const isCharacterInTeam = Array.from(this.members).some(
      (member) => member.name === character.name
    );

    if (isCharacterInTeam) {
      throw new Error(
        `Персонаж с именем '${character.name}' уже есть в команде.`
      );
    }

    this.members.add(character);
  }

  addAll(...characters) {
    for (const character of characters) {
      this.add(character);
    }
  }

  toArray() {
    return Array.from(this.members);
  }
}

export { Team, Character };
