import { Button as RadixButton, type ThemeProps } from '@radix-ui/themes';
import { forwardRef, useCallback, useState, type ElementRef } from "react";
import { useFormContext } from "react-hook-form";
import { ButtonAction, ButtonProps } from "./@types";
import { ConfirmBox } from "./ConfirmBox";
import { useLoading, useTheme } from "./context";
import { useData } from "./context/DataProvider";
import { useStord } from "./core/stord";
import Icon from "./Icon";
import { useSnackbar } from "./Snackbar";



const Button = forwardRef<ElementRef<typeof RadixButton>, ButtonProps>(({
	label,
	actions,
	api,
	icon,
	onClick,
	snackbarSuccess,
	snackbarError,
	confirmBox,
	reloadDataTable,
	color,
	modalId,
}) => {

	// const { loadDataTables } = useCore()
	const fnCtxs = useStord((state) => state.fnCtxs)
	const { clearCurrentFormSeleted } = useData()
	const { showSnackbar } = useSnackbar()
	// const clearCurrentFormSeleted = useStord((state) => state.clearCurrentFormSeleted)
	const { handleSubmit } = useFormContext()
	const { startLoading, stopLoading } = useLoading()

	const [open, setOpen] = useState(false)

	const handleConfirm = useCallback((isConfirm: boolean) => {
		if (isConfirm) {
			executeActions(confirmBox?.True || [])
		} else {
			executeActions(confirmBox?.False || [])
		}
	}, [])



	const executeActions = useCallback(async (
		actionsToExecute: ButtonAction[] = [],
		event?: React.MouseEvent<HTMLButtonElement>
	) => {
		let loaderId: string | undefined;
		// const fnCtxs = useStord((state) => state.fnCtxs)

		try {
			for (const action of actionsToExecute) {
				switch (action) {
					case 'SubmitFormToPostAPI':
					case 'SubmitFormToPatchAPI':
						console.log('2')
						await handleSubmit(async (data) => {
							// TODO: check api info
							console.log('data', data)
							if (data["id"] || data["_id"]) {
								// console.log('apiInfo', apiInfo)
								// console.log(!apiInfo?.parameter && !apiInfo?.body)
								// if (!apiInfo?.parameter && !apiInfo?.body)
								api && await api({ id: data["id"] || data["_id"] }, { ...data })
								// else  
								// 	api && await api({ ...data })
							} else {
								api && await api({ ...data })
							}


							reloadDataTable && await fnCtxs[reloadDataTable]()


							if (snackbarSuccess) {
								showSnackbar({
									variant: snackbarSuccess.type,
									message: snackbarSuccess.message,
								})
							}
						})()
						break;
					// case 'ReloadDataTable':
					// 	console.log('3')
					// 	// Change to table name
					// 	await fnCtxs["Companies"]()
					// 	break;
					case 'ClearCurrentFormSeleted':
						// reset();
						clearCurrentFormSeleted();
						// inc && setFns((prev) => [...prev, inc])

						break;
					case 'StratLoading':
						loaderId = startLoading();
						break;
					case 'StopLoading':
						loaderId && stopLoading(loaderId);
						break;
					case 'CloseModal':



						console.log('close modal')
						console.log(modalId, fnCtxs?.[modalId ?? "modal"])
						fnCtxs?.[modalId ?? "modal"]?.bind(fnCtxs)?.(false)
						fnCtxs?.["modalDatable"]?.bind(fnCtxs)?.(false)
						fnCtxs?.["modalEdit"]?.bind(fnCtxs)?.(false)
						break;
					default:
						break;
				}
			}

			if (event && onClick) {
				onClick(event);
			}


			// console.log('reloadDataTable', reloadDataTable)

			// if (snackbarSuccess) {
			// 	showSnackbar({
			// 		variant: snackbarSuccess.type,
			// 		message: snackbarSuccess.message,
			// 	})
			// }
		} catch (err) {
			loaderId && stopLoading(loaderId);
			// throw err;
			if (snackbarError === "$exception") {
				showSnackbar({
					variant: "error",
					message: "An error occurred",
				})
			}
		}

	}, [api, clearCurrentFormSeleted, handleSubmit, fnCtxs, onClick, showSnackbar, snackbarSuccess, startLoading, stopLoading, modalId, reloadDataTable])

	const handleClieck = useCallback(async (e: React.MouseEvent<HTMLButtonElement>) => {
		let [a1] = actions || []

		if (a1 === "ConfirmBox") {
			setOpen(true)
			return;
		}

		await executeActions(actions, e)


	}, [actions, executeActions, onClick, showSnackbar, snackbarError, snackbarSuccess, confirmBox, modalId])

	const theme = useTheme()

	return <>

		<RadixButton
			className="cursor-pointer "
			color={theme.components.button?.color as ThemeProps['accentColor'] || color || 'blue'}
			onClick={handleClieck}
		>{icon ? <Icon icon={icon} size={14} /> : ""}
			{label}
		</RadixButton>
		{/* <pre>{JSON.stringify(fnCtxs, null, 2)}</pre> */}
		<ConfirmBox
			id="confirmBox"
			open={open}
			onOpenChange={() => setOpen(prev => !prev)}
			onConfirm={handleConfirm}
			title={confirmBox?.title || ""}
			description={confirmBox?.description || ""}
		/>
	</>
})

Button.displayName = 'Button';

export { Button };
