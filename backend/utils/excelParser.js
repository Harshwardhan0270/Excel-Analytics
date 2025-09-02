const XLSX = require('xlsx');
const fs = require('fs');

class ExcelParser {
  static async parseFile(filePath) {
    try {
      // Read the Excel file
      const workbook = XLSX.readFile(filePath);
      const sheetNames = workbook.SheetNames;
      
      const parsedData = {
        sheets: [],
        metadata: {
          totalSheets: sheetNames.length,
          totalRows: 0,
          totalColumns: 0,
          fileType: filePath.endsWith('.xlsx') ? 'xlsx' : 'xls'
        }
      };

      // Parse each sheet
      for (const sheetName of sheetNames) {
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON with header row as keys
        const jsonData = XLSX.utils.sheet_to_json(worksheet, { 
          header: 1,
          defval: null,
          raw: false
        });

        if (jsonData.length === 0) continue;

        // Get column headers (first row)
        const headers = jsonData[0] || [];
        const dataRows = jsonData.slice(1);

        // Clean and validate headers
        const cleanHeaders = headers.map((header, index) => {
          if (header === null || header === undefined || header === '') {
            return `Column_${index + 1}`;
          }
          return String(header).trim();
        });

        // Convert data rows to objects
        const structuredData = dataRows.map(row => {
          const rowObj = {};
          cleanHeaders.forEach((header, index) => {
            rowObj[header] = row[index] !== undefined ? row[index] : null;
          });
          return rowObj;
        });

        const sheetData = {
          name: sheetName,
          columns: cleanHeaders,
          rowCount: dataRows.length,
          data: structuredData.slice(0, 1000) // Limit to first 1000 rows for performance
        };

        parsedData.sheets.push(sheetData);
        parsedData.metadata.totalRows += dataRows.length;
        parsedData.metadata.totalColumns = Math.max(
          parsedData.metadata.totalColumns, 
          cleanHeaders.length
        );
      }

      return parsedData;
    } catch (error) {
      console.error('Excel parsing error:', error);
      throw new Error(`Failed to parse Excel file: ${error.message}`);
    }
  }

  static validateData(data) {
    if (!data || !data.sheets || data.sheets.length === 0) {
      throw new Error('No valid sheets found in the Excel file');
    }

    for (const sheet of data.sheets) {
      if (!sheet.columns || sheet.columns.length === 0) {
        throw new Error(`Sheet "${sheet.name}" has no columns`);
      }
      
      if (sheet.rowCount === 0) {
        console.warn(`Sheet "${sheet.name}" has no data rows`);
      }
    }

    return true;
  }

  static getColumnTypes(sheet) {
    if (!sheet.data || sheet.data.length === 0) {
      return {};
    }

    const columnTypes = {};
    
    sheet.columns.forEach(column => {
      const values = sheet.data
        .map(row => row[column])
        .filter(val => val !== null && val !== undefined && val !== '');

      if (values.length === 0) {
        columnTypes[column] = 'empty';
        return;
      }

      // Check if all values are numbers
      const numericValues = values.filter(val => !isNaN(parseFloat(val)) && isFinite(val));
      if (numericValues.length === values.length) {
        columnTypes[column] = 'numeric';
        return;
      }

      // Check if all values are dates
      const dateValues = values.filter(val => !isNaN(Date.parse(val)));
      if (dateValues.length === values.length) {
        columnTypes[column] = 'date';
        return;
      }

      // Default to text
      columnTypes[column] = 'text';
    });

    return columnTypes;
  }

  static getSampleData(sheet, limit = 10) {
    if (!sheet.data) return [];
    return sheet.data.slice(0, limit);
  }

  static getColumnStats(sheet, column) {
    if (!sheet.data || !column) return null;

    const values = sheet.data
      .map(row => row[column])
      .filter(val => val !== null && val !== undefined && val !== '');

    if (values.length === 0) {
      return { count: 0, type: 'empty' };
    }

    const stats = {
      count: values.length,
      unique: [...new Set(values)].length,
      type: 'text'
    };

    // If numeric, calculate additional stats
    const numericValues = values
      .map(val => parseFloat(val))
      .filter(val => !isNaN(val) && isFinite(val));

    if (numericValues.length === values.length) {
      stats.type = 'numeric';
      stats.min = Math.min(...numericValues);
      stats.max = Math.max(...numericValues);
      stats.avg = numericValues.reduce((a, b) => a + b, 0) / numericValues.length;
      stats.sum = numericValues.reduce((a, b) => a + b, 0);
    }

    return stats;
  }
}

module.exports = ExcelParser;