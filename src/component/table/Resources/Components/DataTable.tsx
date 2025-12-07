import * as React from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import { Box, Text } from "@/wrappers";
import { StyledTableCell } from "@/wrappers/table-cells";
import { TableCell, TableSortLabel } from "@mui/material";

export type sortPropsType = {
  sortBy: string,
  sortOrder: "asc" | "desc"
}

export type headerDataPropsType = {
  id: string
  label: string
  align?: "center" | "left" | "right" | "inherit" | "justify" | undefined
  sortBy?: boolean
} | { [key: string]: any }
interface EnhancedTableProps {
  onRequestSort: (
    event: React.MouseEvent<unknown>,
    property: string,
  ) => void;
  sort?: sortPropsType
  headerData: headerDataPropsType[];
}

function EnhancedTableHead(props: EnhancedTableProps) {
  const { sort, headerData, onRequestSort } = props;
  const createSortHandler = (property: string) => (event: React.MouseEvent<unknown>) => {
    onRequestSort(event, property);
  };

  return (
    <TableRow>
      {headerData.map((headerCell) => (
        <StyledTableCell
          key={headerCell.id}
          align={headerCell?.align || "left"}
          sortDirection={sort?.sortBy === headerCell.label ? sort?.sortOrder : false}
        >
          {headerCell.sortBy ?
            <TableSortLabel
              active={sort?.sortBy === headerCell.id}
              direction={sort?.sortBy === headerCell.id ? sort?.sortOrder : "asc"}
              onClick={createSortHandler(headerCell.id)}
            >
              <Text variant="caption">{headerCell.label}</Text>
            </TableSortLabel>
            :
            <Text variant="caption">{headerCell.label}</Text>
          }
        </StyledTableCell>
      ))}
    </TableRow>
  );
}


export default function DataTable({
  headerData,
  children,
  Pagination,
  Filters,
  isLoading,
  handleSort,
  isEmpty,
  sort,
  earningData
}: //   open,
  //   toggleDelete,
  //   deleteFunc,
  {
    headerData: headerDataPropsType[];
    children?: any;
    Pagination?: any;
    Filters?: any;
    isLoading?: boolean;
    isEmpty?: boolean;
    sort?: sortPropsType
    earningData?: any;
    handleSort: (value: sortPropsType) => void;
    //   open: any;
    //   toggleDelete: any;
    //   deleteFunc: any;
  }) {

  const handleRequestSort = (
    event: React.MouseEvent<unknown>,
    property: string,
  ) => {
    const isAsc = sort?.sortBy === property && sort?.sortOrder === "asc";
    var sortOrder: "asc" | "desc" = isAsc ? 'desc' : 'asc';
    var data = {
      sortBy: property,
      sortOrder: sortOrder
    }
    handleSort(data)
  };

  return (
    <TableContainer component={Paper}>
      <Table sx={{ minWidth: 700 }} aria-label="customized table">
        <>
          <TableHead>
            {(Filters || Pagination) && (
              <TableRow>
                <StyledTableCell colSpan={headerData?.length}>
                  <Box
                    sx={{
                      display: "grid",
                      gridTemplateColumns: "1fr 1fr",
                    }}
                  >
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                      }}
                    >
                      {Filters && <Filters />}
                    </Box>
                    <Box>{Pagination && <Pagination />}</Box>
                  </Box>
                </StyledTableCell>
              </TableRow>
            )}
            {!isLoading && isEmpty ? (
              <Box center column sx={{ py: "64px" }}>
                <Text s={24} sx={{ mt: "16px" }}>
                  {"No Data Available"}
                </Text>
                {/* <Text s={16} sx={{ fontWeight: 400 }}>
                      {'No Data Available'}
                    </Text> */}
              </Box>
            ) : (
              <EnhancedTableHead sort={sort} headerData={headerData} onRequestSort={handleRequestSort} />
            )}
          </TableHead>
          {isLoading ?
            <TableRow style={{ width: '100%' }}>
              <TableCell colSpan={headerData?.length} style={{ textAlign: 'center' }}>
                <Box center column sx={{ py: "64px" }}>
                  <Text s={24} sx={{ mt: "16px" }}>
                    {"Loading Data"}
                  </Text>
                </Box>
              </TableCell>
            </TableRow>
            :
            <TableBody>{children}</TableBody>
          }
        </>
      </Table>
    </TableContainer>
  );
}
