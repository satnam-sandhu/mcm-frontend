import React from 'react';
import { Link } from 'react-router-dom';

interface CustomLinkProps {
	to: string;
	query?: { [key: string]: string };
	children?: React.ReactNode;
}

export const CustomLink: React.FC<CustomLinkProps> = ({ to, query, children }) => {
	// Construct the full URL with query parameters
	const urlWithQuery = query ? `${to}?${new URLSearchParams(query).toString()}` : to;

	return <Link to={urlWithQuery}>{children}</Link>;
};
