import {
	CloseButton,
	Dialog,
	Group,
	IconButton,
	Input,
	Portal,
} from "@chakra-ui/react";
import type { Dispatch, SetStateAction } from "react";
import { FaCopy } from "react-icons/fa6";

export default function SharePopup({
	open,
	setOpen,
}: {
	open: boolean;
	setOpen: Dispatch<SetStateAction<boolean>>;
}) {
	return (
		<Dialog.Root
			open={open}
			onOpenChange={(e) => setOpen(e.open)}
			placement="center"
		>
			<Portal>
				<Dialog.Backdrop />
				<Dialog.Positioner>
					<Dialog.Content>
						<Dialog.Header>
							<Dialog.Title>共有</Dialog.Title>
						</Dialog.Header>
						<Dialog.Body>
							<Group attached w="full">
								<Input
									fontFamily="mono"
									defaultValue="http://192.168.1.2/is-your-ip/you-are-an-idiot"
								/>
								<IconButton variant="outline">
									<FaCopy />
								</IconButton>
							</Group>
						</Dialog.Body>
						<Dialog.CloseTrigger asChild>
							<CloseButton size="sm" />
						</Dialog.CloseTrigger>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
}
