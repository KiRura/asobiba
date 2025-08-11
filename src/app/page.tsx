import {
	Box,
	Button,
	Card,
	Container,
	EmptyState,
	Flex,
	Group,
	Heading,
	IconButton,
	VStack,
} from "@chakra-ui/react";
import { FaBars, FaImage, FaMoon, FaUpload } from "react-icons/fa6";

export default function Page() {
	return (
		<>
			<Box borderBottomWidth={1} bg="bg">
				<Container>
					<Flex align="center" justify="space-between" py="2">
						<Heading>アップロード</Heading>
						<Group>
							<IconButton variant="outline">
								<FaMoon />
							</IconButton>
							<IconButton variant="outline">
								<FaBars />
							</IconButton>
						</Group>
					</Flex>
				</Container>
			</Box>
			<Container py="4">
				<Card.Root borderStyle="dashed">
					<EmptyState.Root>
						<EmptyState.Content>
							<EmptyState.Indicator>
								<FaUpload />
							</EmptyState.Indicator>
							<VStack textAlign="center">
								<EmptyState.Title>ファイルをアップロード</EmptyState.Title>
								<EmptyState.Description>
									選択もしくはドラッグアンドドロップ
								</EmptyState.Description>
							</VStack>
							<Group>
								<Button>
									<FaUpload />
									ファイルを選択
								</Button>
								<Button variant="outline">
									<FaImage />
									写真を選択
								</Button>
							</Group>
						</EmptyState.Content>
					</EmptyState.Root>
				</Card.Root>
			</Container>
		</>
	);
}
