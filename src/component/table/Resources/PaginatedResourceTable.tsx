import React from 'react';

// export type SectionWrapperComponentProps = { children: (JSX.Element | null)[] };

// export type PaginatedResourcesTableProps<T> = {
// 	sizes?: { md?: number | string; lg?: number | string; xl?: number | string };
// 	Table: ReactNode | JSX.Element | any;
// } & ResourcesListProps;

interface PaginatedResourcesTableProps {
	Table: React.ComponentType<any>; 
  }

const PaginatedResourcesTable: React.FC<PaginatedResourcesTableProps> = ({ Table, ...otherResourceListProps }) => {
	return <Table {...otherResourceListProps} />;
}

export default  PaginatedResourcesTable;