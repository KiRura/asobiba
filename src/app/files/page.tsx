"use client";

import {
	Button,
	Card,
	Container,
	Flex,
	Group,
	Heading,
	Icon,
	IconButton,
	Menu,
	Portal,
	SimpleGrid,
	Text,
	VStack,
} from "@chakra-ui/react";
import { useState } from "react";
import {
	FaDownload,
	FaEllipsisVertical,
	FaEraser,
	FaEye,
	FaFile,
	FaPen,
	FaShare,
} from "react-icons/fa6";
import EditPopup from "@/components/edit";
import SharePopup from "@/components/share";

const uploaded = [
	{
		name: "スクリーンショット.png",
		size: "1.3",
	},
	{
		name: "スクリーンショット (2).png",
		size: "1.1",
	},
];

export default function Page() {
	const [editPopupOpen, setEditPopupOpen] = useState<boolean>(false);
	const [sharePopupOpen, setSharePopupOpen] = useState<boolean>(false);

	return (
		<>
			<EditPopup open={editPopupOpen} setOpen={setEditPopupOpen} />
			<SharePopup open={sharePopupOpen} setOpen={setSharePopupOpen} />
			<Container>
				<VStack>
					<Heading>アップロード済み</Heading>
					<SimpleGrid gap="2" w="full" columns={{ lgDown: 1, lg: 2, xl: 3 }}>
						{uploaded.map((data) => (
							<>
								<Card.Root key={data.name} size="sm" w="full">
									<Card.Body>
										<Flex gap="4" justify="space-between">
											<Flex gap="4">
												<Flex borderWidth={1} h="fit" p="4" rounded="sm">
													<Icon color="fg.muted">
														<FaFile />
													</Icon>
												</Flex>
												<Flex direction="column">
													<Heading>{data.name}</Heading>
													<Text color="fg.subtle" fontFamily="mono">
														{data.size} MB
													</Text>
												</Flex>
											</Flex>
											<Menu.Root>
												<Menu.Trigger asChild>
													<IconButton size="sm" variant="outline">
														<FaEllipsisVertical />
													</IconButton>
												</Menu.Trigger>
												<Portal>
													<Menu.Positioner>
														<Menu.Content>
															<Menu.ItemGroup>
																<Menu.Item value="share">
																	<FaEye />
																	表示
																</Menu.Item>
																<Menu.Item
																	value="edit"
																	onClick={() => setEditPopupOpen(true)}
																>
																	<FaPen />
																	編集
																</Menu.Item>
															</Menu.ItemGroup>
															<Menu.Separator />
															<Menu.ItemGroup>
																<Menu.Item
																	value="delete"
																	color="fg.error"
																	_hover={{ bg: "bg.error", color: "fg.error" }}
																>
																	<FaEraser />
																	削除
																</Menu.Item>
															</Menu.ItemGroup>
														</Menu.Content>
													</Menu.Positioner>
												</Portal>
											</Menu.Root>
										</Flex>
									</Card.Body>
									<Card.Footer justifyContent="end">
										<Group attached>
											<Button variant="outline">
												<FaDownload />
												ダウンロード
											</Button>
											<Button
												variant="outline"
												onClick={() => setSharePopupOpen(true)}
											>
												<FaShare />
												共有
											</Button>
										</Group>
									</Card.Footer>
								</Card.Root>
							</>
						))}
					</SimpleGrid>
				</VStack>
			</Container>
		</>
	);
}
