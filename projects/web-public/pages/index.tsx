import { sum } from "@alura/utils/math/sum";
import { Text } from "@alura/design-system/components/text";

export default function HomeScreen() {
    return (
        <div>
            Home <Text tag="h1">@alura/utils/math/sum sum(2,2): {sum(2, 2)}</Text>
        </div>
    );
}
