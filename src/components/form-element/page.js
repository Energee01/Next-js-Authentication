import { Input } from "../ui/input";

function CommonFormElement({currentItem, value, onChange}) {
    switch (currentItem.componentType) {
        case 'input' :
        default:
            return (
                <Input
                    name={currentItem.name}
                    id={currentItem.name}
                    type={currentItem.type}
                    placeholder={currentItem.placeholder}
                    value={value}
                    onChange={onChange}
                />
            );

    }
}

export default CommonFormElement;