import styled from "styled-components";

const StyledText = styled.span``;

interface TextProps {
    tag: "h1" | "h2";
    children: React.ReactNode;
}

export function Text({ tag, children, ...props }: TextProps) {
    return (
        <StyledText as={tag} {...props}>
            {" "}
            {children}
        </StyledText>
    );
}
