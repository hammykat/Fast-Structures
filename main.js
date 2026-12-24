class CustomObject {
    constructor() {
        this.maps = new Map();
    }

    setField(name, value) {
        this.maps.set(name, value);
    }

    getField(name) {
        return this.maps.get(name);
    }

    hasField(name) {
        return this.maps.has(name);
    }

    getFieldNames() {
        return [...this.maps.keys()];
    }
}

class Enum {
    constructor() {
        this.map = new Map();
        this.numOfKeys = 0;
        this.nextId = 1;
    }

    addKey(name) {
        if(!this.map.has(name)) {
            this.numOfKeys++;
            this.nextId++;
            this.map.set(name, this.nextId);
        }
    }

    getKeyVal(name) {
        if(this.map.has(name)) {
            return this.map.get(name);
        } else {
            return -1;
        }
    }

    removeKey(name) {
        if(this.map.has(name)) {
            this.map.delete(name);
            this.numOfKeys--;
        }
    }

    getKeys() {
        return [...this.map.keys()];
    }

    containsKey(name) {
        return this.map.has(name);
    }
}

function toFloat(value) {
  const num = Number(String(value ?? '').trim());
  return Number.isFinite(num) ? num : null;
}

let Objects = new Map();
let Enums = new Map();
let SelectedEnum = '';

(function (Scratch) {
  'use strict';

  class FastStructures {
    getInfo() {
      return {
        id: 'faststructures',
        name: 'Fast Structures',
        blocks: [
            {
                blockType: Scratch.BlockType.LABEL,
                text: 'Objects'
            },
            {
                opcode: 'NewObject',
                text: 'Create new object [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myObject'
                    }

                }
            },
            {
                opcode: 'SetObjectField',
                text: 'Set object [Name]\'s field [Field] to [Value]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myObject'
                    },
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    },
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: '0'
                    },
                }
            },
            {
                opcode: 'GetObjectField',
                text: 'Get object [Name]\'s field [Field]',
                blockType: Scratch.BlockType.REPORTER,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myObject'
                    },
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    }
                }
            },
            {
                opcode: 'ObjectHasField',
                text: 'Object [Name] has field [Field]?',
                blockType: Scratch.BlockType.BOOLEAN,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myObject'
                    },
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    }
                }
            },
            {
                blockType: Scratch.BlockType.LABEL,
                text: 'Enums'
            },
            {
                opcode: 'CreateNewEnum',
                text: 'Create new enum with name [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myEnum'
                    }
                }
            },
            {
                opcode: 'SelectEnum',
                text: 'Select enum [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'EnumMenu'
                    }
                }
            },
            {
                opcode: 'AddValueToEnum',
                text: 'Add value [Value] to enum [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'EnumMenu'
                    },
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myState'
                    }
                }
            },
            {
                opcode: 'AddValueToSelectedEnum',
                text: 'Add value [Value] to selected enum',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myState'
                    }
                }
            },
            {
                opcode: 'GetValueFromEnum',
                text: '[Value] from enum [Name]',
                blockType: Scratch.BlockType.REPORTER,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'EnumMenu'
                    },
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myState'
                    }
                }
            },
            {
                opcode: 'GetValueFromSelectedEnum',
                text: '[Value] from selected enum',
                blockType: Scratch.BlockType.REPORTER,
                arguments: {
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ValuesInEnumMenu'
                    }
                }
            },
            {
                opcode: 'ClearAllEnums',
                text: 'Clear all enums',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {}
            }
        ],

        menus: {
            EnumMenu: {
                acceptReporters: false,
                items: 'GetAllEnums'
            },
            ValuesInEnumMenu: {
                acceptReporters: false,
                items: 'GetAllValuesInSelectedEnum'
            }
        }
      };
    }

    // Creates a new object with a name
    NewObject(args) {
        const name = String(args.Name ?? '');
        if(!name) return;
        Objects.set(name, new CustomObject());
    }

    // Creates field if not exists
    SetObjectField(args) {
        const name = String(args.Name ?? '');
        if(Objects.has(name)) {
            let val = toFloat(args.Value);
            Objects.get(name).setField(args.Field, (val == null)? args.Value : val);
        } 
    }

    // Gets the object's field
    GetObjectField(args) {
        if(Objects.has(args.Name)) {
            let raw_val = Objects.get(args.Name).getField(args.Field);
            if(raw_val == null) return '';
            let val = toFloat(raw_val);
            return (val == null)? String(raw_val ?? '') : val;
        }
        return '';
    }

    ObjectHasField(args) {
        if(Objects.has(args.Name)) {
            return Boolean(Objects.get(args.Name).hasField(args.Field));
        }
        return false;
    }


    // Enums ------------------------------------------------

    // Menus
    GetAllEnums() {
        const keys = [...Enums.keys()]; 
        return keys.length > 0 ? keys : [''];
    }
    GetAllValuesInSelectedEnum() {
        if(!SelectedEnum) return [''];
        let keys = Enums.get(SelectedEnum).getKeys();
        return (keys.length > 0)? keys : [''];
    }


    CreateNewEnum(args) {
        const name = String(args.Name ?? '');
        if(!name) return;
        Enums.set(name, new Enum());
    }
    ClearAllEnums(args) {
        Enums.clear();
    }

    AddValueToEnum(args) {
        const name = String(args.Name ?? '');
        const val = String(args.Value ?? '');
        if(!Enums.has(name)) return;
        if(!val) return;
        Enums.get(name).addKey(val);
    }
    AddValueToSelectedEnum(args) {
        const val = String(args.Value ?? '');
        if(!SelectedEnum || !val) return;
        Enums.get(SelectedEnum).addKey(val);
    }

    SelectEnum(args) {
        const name = String(args.Name ?? '');
        if(!Enums.has(name)) return;
        SelectedEnum = name;
    }

    GetValueFromEnum(args) {
        const name = String(args.Name ?? '');
        const val = String(args.Value ?? '');
        if(Enums.has(name) && val) {
            return Enums.get(name).getKeyVal(val);
        } else {
            return -1;
        }
    }
    GetValueFromSelectedEnum(args) {
        const val = String(args.Value ?? '');
        if(!SelectedEnum) return -1;
        return Enums.get(SelectedEnum).getKeyVal(val);
    }
  }

  Scratch.extensions.register(new FastStructures());
})(Scratch);
