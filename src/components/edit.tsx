import {
	Button,
	CloseButton,
	Dialog,
	Group,
	Input,
	Portal,
} from "@chakra-ui/react";
import type { Dispatch, SetStateAction } from "react";

export default function EditPopup({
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
							<Dialog.Title>ファイル名変更</Dialog.Title>
						</Dialog.Header>
						<Dialog.Body>
							<Group w="full" attached>
								<Input
									w="full"
									fontFamily="mono"
									defaultValue="スクリーンショット (2)"
								/>
								<Input
									minW="20"
									w="fit"
									fontFamily="mono"
									defaultValue=".png"
								/>
							</Group>
						</Dialog.Body>
						<Dialog.Footer>
							<Dialog.ActionTrigger asChild>
								<Button>確定</Button>
							</Dialog.ActionTrigger>
						</Dialog.Footer>
						<Dialog.CloseTrigger asChild>
							<CloseButton size="sm" />
						</Dialog.CloseTrigger>
					</Dialog.Content>
				</Dialog.Positioner>
			</Portal>
		</Dialog.Root>
	);
}
