import { useState } from 'react';
import { Image, Button } from 'antd';
import { CloseCircleOutlined } from '@ant-design/icons';

export const ImageGallery = ({ images, deleteImage, enableDelete = false }: any) => {
	const [previewVisible, setPreviewVisible] = useState(false);
	const [previewImage, setPreviewImage] = useState('');
	const [currentIndex, setCurrentIndex] = useState(0);
	const [deleteIndex, setDeleteIndex] = useState(-1);

	const getColumnsCount = () => {
		if (window.innerWidth > 1280) return 4;
		if (window.innerWidth > 992) return 3;
		if (window.innerWidth > 768) return 2;
		return 1;
	};

	const handlePreview = (index: any) => {
		setPreviewImage(images[index]?.url);
		setCurrentIndex(index);
		setPreviewVisible(true);
	};

	const handleCancel = () => {
		setPreviewVisible(false);
	};

	const handleDelete = (index: any) => {
		setDeleteIndex(index);
		deleteImage(images?.[index]);
	};

	const handleConfirmDelete = () => {
		const updatedImages = images.filter((_: any, index: any) => index !== deleteIndex);
		// Perform action to delete image from backend if required
		// Example: call API to delete image with index `deleteIndex`
		console.log('Deleting image at index:', deleteIndex);
		setDeleteIndex(-1);
	};

	const handlePrev = () => {
		const newIndex = (currentIndex - 1 + images.length) % images.length;
		handlePreview(newIndex);
	};

	const handleNext = () => {
		const newIndex = (currentIndex + 1) % images.length;
		handlePreview(newIndex);
	};

	const showImagesCount = getColumnsCount();
	const showRemainingCount = images.length - getColumnsCount();
	const remainingCount = showRemainingCount > 0 ? `+${showRemainingCount}` : '';

	return (
		<div
			style={{
				display: 'grid',
				gridTemplateColumns: `repeat(${getColumnsCount()}, 1fr)`,
				columnGap: '10px',
				rowGap: '10px',
				margin: '3rem 0 0',
			}}
		>
			<Image.PreviewGroup>
				{images?.map((image: any, index: any) => (
					<div
						key={index}
						style={{
							width: '100%',
							height: '125px',
							borderRadius: '4px',
							overflow: 'hidden',
							position: 'relative',
							display: showImagesCount >= index + 1 ? 'block' : 'none',
						}}
					>
						<Image
							width={'100%'}
							height={'100%'}
							src={image?.url}
							onClick={() => handlePreview(index)}
							style={{ cursor: 'pointer', objectFit: 'cover' }}
						/>
						{enableDelete && (
							<Button
								type="link"
								danger
								onClick={() => handleDelete(index)}
								style={{
									position: 'absolute',
									top: '3px',
									right: '-5px',
									zIndex: 1,
									color: 'white',
								}}
							>
								<CloseCircleOutlined size={5} />
							</Button>
						)}
						{showRemainingCount > 0 && index === getColumnsCount() - 1 && (
							<div
								style={{
									position: 'absolute',
									bottom: '0',
									right: '0',
									background: 'rgba(0, 0, 0, 0.5)',
									color: '#fff',
									padding: '4px',
									borderRadius: '0 0 4px 0',
									fontSize: '20px',
									display: 'flex',
									justifyContent: 'center',
									alignItems: 'center',
									cursor: 'pointer',
								}}
								onClick={() => {
									// Calculate the index of the last visible image on the current page
									const lastIndex = index * getColumnsCount() - 1;
									handlePreview(lastIndex);
								}}
							>
								{remainingCount}
							</div>
						)}
					</div>
				))}
			</Image.PreviewGroup>
		</div>
	);
};
