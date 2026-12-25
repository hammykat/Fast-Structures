(function (Scratch) {
  'use strict';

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
            let keys = [...this.maps.keys()];
            return (keys.length > 0)? keys : [''];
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
            let keys = [...this.map.keys()];
            return (keys.length > 0)? keys : [''];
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
    let SelectedObject = '';
    let ClassBeingDefined = '';
    let ClassTemplates = new Map();
    let ActiveClassByThread = new Map();

    let Enums = new Map();
    let SelectedEnum = '';

  class FastStructures {
    getInfo() {
      return {
        id: 'hammykatfaststructures',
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
                opcode: 'SelectObject',
                text: 'Select object [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ObjectsMenu'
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
                        menu: 'ObjectsMenu'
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
                opcode: 'SetSelectedObjectField',
                text: 'Set selected object\'s field [Field] to [Value]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ObjectFieldsMenu'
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
                        menu: 'ObjectsMenu'
                    },
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    }
                }
            },
            {
                opcode: 'GetSelectedObjectField',
                text: 'Get selected object\'s field [Field]',
                blockType: Scratch.BlockType.REPORTER,
                arguments: {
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
                        menu: 'ObjectsMenu'
                    },
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    }
                }
            },
            {
                opcode: 'SelectedObjectHasField',
                text: 'Selected object has field [Field]?',
                blockType: Scratch.BlockType.BOOLEAN,
                arguments: {
                    Field: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    }
                }
            },
            {
                opcode: 'DeleteObject',
                text: 'Delete object [Name]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ObjectsMenu'
                    }
                }
            },

            // Classes -------------------------------------

            {
                opcode: 'DefineClass',
                text: 'Define class [Name]',
                blockType: Scratch.BlockType.LOOP,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myClass'
                    }
                }
            },
            {
                opcode: 'NewField',
                text: 'Field [Name] with value [Value]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myField'
                    },
                    Value: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: '0'
                    }
                }
            },
            {
                opcode: 'GetFieldsInClass',
                text: 'Get fields in class [Name]',
                blockType: Scratch.BlockType.REPORTER,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ClassesMenu'
                    }
                }
            },
            {
                opcode: 'NewObjectWithClass',
                text: 'Create new object [Name] with class [ClassName]',
                blockType: Scratch.BlockType.COMMAND,
                arguments: {
                    Name: {
                        type: Scratch.ArgumentType.STRING,
                        defaultValue: 'myObject'
                    },
                    ClassName: {
                        type: Scratch.ArgumentType.STRING,
                        menu: 'ClassesMenu'
                    }
                }
            },

            // Enums ---------------------------------------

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
            },
            ClassesMenu: {
                acceptReporters: false,
                items: 'GetAllClasses'
            },
            ObjectsMenu: {
                acceptReporters: true,
                items: 'GetAllObjects'
            },
            ObjectFieldsMenu: {
                acceptReporters: true,
                items: 'GetAllFieldsInSelectedObject'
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

    SelectObject(args) {
        const name = String(args.Name ?? '');
        if(!name || !Objects.has(name)) return;
        SelectedObject = name;
    }

    // Creates field if not exists
    SetObjectField(args) {
        const name = String(args.Name ?? '');
        if(Objects.has(name)) {
            let val = toFloat(args.Value);
            Objects.get(name).setField(args.Field, (val == null)? args.Value : val);
        } 
    }
    SetSelectedObjectField(args) {
        if(!SelectedObject) return;
        let val = toFloat(args.Value);
        Objects.get(SelectedObject).setField(args.Field, (val == null)? args.Value : val);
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
    GetSelectedObjectField(args) {
        if(!SelectedObject) return;
        let raw_val = Objects.get(SelectedObject).getField(args.Field);
        if(raw_val == null) return '';
        let val = toFloat(raw_val);
        return (val == null)? String(raw_val ?? '') : val;
    }

    ObjectHasField(args) {
        const name = String(args.Name ?? '');
        if(name && Objects.has(name)) {
            return Boolean(Objects.get(args.Name).hasField(args.Field));
        }
        return false;
    }
    SelectedObjectHasField(args) {
        if(!SelectedObject) return false;
        return Boolean(Objects.get(SelectedObject).hasField(args.Field));
    }

    DeleteObject(args) {
        const name = String(args.Name ?? '');
        if(name && Objects.has(name)) {
            if(SelectedObject == name) SelectedObject = '';
            Objects.delete(name);
        }
    }

    DefineClass(args, util) {
        const className = String(args.Name ?? '').trim();
        if (!className) return;

        ClassTemplates.set(className, new CustomObject());
        if (util && util.thread) {
            ActiveClassByThread.set(util.thread, className);
        }

        // Run the inner stack once (isLoop = false)
        util.startBranch(1, false);
    }

    NewField(args, util) {
        const name = String(args.Name ?? '').trim();
        if (!name) return;

        const activeClass = util && util.thread
            ? ActiveClassByThread.get(util.thread)
            : ClassBeingDefined;

        if (!activeClass || !ClassTemplates.has(activeClass)) return;

        let val = toFloat(args.Value);
        ClassTemplates.get(activeClass).setField(name, (val != null) ? val : args.Value);
    }

    NewObjectWithClass(args) {
        const name = String(args.Name ?? '').trim();
        const className = String(args.ClassName ?? '').trim();
        if(!name || !className) return;
        Objects.set(name, this.createInstance(className));
    }

    GetFieldsInClass(args) {
        const name = String(args.Name ?? '').trim();
        if(!name || !ClassTemplates.has(name)) return [''];
        return ClassTemplates.get(name).getFieldNames();
    }

    // Isn't called by user
    createInstance(className) {
        const template = ClassTemplates.get(className);
        const instance = new CustomObject();

        if (template) {
            for (const [key, value] of template.maps.entries()) {
                // structuredClone handles nested arrays/objects safely; fallback if needed
                const clonedValue =
                    typeof structuredClone === 'function' ? structuredClone(value) : value;
                instance.setField(key, clonedValue);
            }
        }

        return instance;
    }

    // Enums ------------------------------------------------

    // Menus
    GetAllEnums() {
        const keys = [...Enums.keys()]; 
        return (keys.length > 0)? keys : [''];
    }
    GetAllValuesInSelectedEnum() {
        if(!SelectedEnum) return [''];
        let keys = Enums.get(SelectedEnum).getKeys();
        return (keys.length > 0)? keys : [''];
    }
    GetAllClasses() {
        const keys = [...ClassTemplates.keys()]; 
        return (keys.length > 0)? keys : [''];
    }
    GetAllObjects() {
        const keys = [...Objects.keys()]; 
        return (keys.length > 0)? keys : [''];
    }
    GetAllFieldsInSelectedObject() {
        if (!SelectedObject || !Objects.has(SelectedObject)) return [''];
        let keys = Objects.get(SelectedObject).getFieldNames();
        return (keys.length > 0) ? keys : [''];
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
