/* E2 Library - JS */
'use strict';
/*-----------------------------------------------------------*/
/* Starter code - DO NOT edit the code below. */
/*-----------------------------------------------------------*/

// NOTE: refreshing will reset the data
// global counts
let numberOfBooks = 0; // total number of books
let numberOfPatrons = 0; // total number of patrons

// global arrays
const libraryBooks = [] // Array of books owned by the library (whether they are loaned or not)
const patrons = [] // Array of library patrons.

// Book 'class'
class Book {
	constructor(title, author, genre) {
		this.title = title;
		this.author = author;
		this.genre = genre;
		this.patron = null; // will be the patron objet

		// set book ID
		this.bookId = numberOfBooks;
		numberOfBooks++;
	}

	setLoanTime() {
		// Create a setTimeout that waits 3 seconds before indicating a book is overdue

		const self = this; // keep book in scope of anon function (why? the call-site for 'this' in the anon function is the DOM window)
		setTimeout(function() {
			
			console.log('overdue book!', self.title)
			changeToOverdue(self);

		}, 3000)

	}
}

// Patron constructor
const Patron = function(name) {
	this.name = name;
	this.cardNumber = numberOfPatrons;

	numberOfPatrons++;
}


// Adding these books does not change the DOM - we are simply setting up the 
// book and patron arrays as they appear initially in the DOM.
libraryBooks.push(new Book('Harry Potter', 'J.K. Rowling', 'Fantasy'));
libraryBooks.push(new Book('1984', 'G. Orwell', 'Dystopian Fiction'));
libraryBooks.push(new Book('A Brief History of Time', 'S. Hawking', 'Cosmology'));

patrons.push(new Patron('Jim John'))
patrons.push(new Patron('Kelly Jones'))

// Patron 0 loans book 0
libraryBooks[0].patron = patrons[0]
// Set the overdue timeout
libraryBooks[0].setLoanTime()  // check console to see a log after 3 seconds


/* Select all DOM form elements you'll need. */ 
const bookAddForm = document.querySelector('#bookAddForm');
const bookInfoForm = document.querySelector('#bookInfoForm');
const bookLoanForm = document.querySelector('#bookLoanForm');
const patronAddForm = document.querySelector('#patronAddForm');

/* bookTable element */
const bookTable = document.querySelector('#bookTable')
/* bookInfo element */
const bookInfo = document.querySelector('#bookInfo')
/* Full patrons entries element */
const patronEntries = document.querySelector('#patrons')

// remove book in library element
const removeBookEntries = document.querySelector('#removeBookForm');

// remove patron in library element
const removePatronEntries = document.querySelector('#removePatronForm');

/* Event listeners for button submit and button click */

bookAddForm.addEventListener('submit', addNewBookToBookList);
bookLoanForm.addEventListener('submit', loanBookToPatron);
patronAddForm.addEventListener('submit', addNewPatron)
bookInfoForm.addEventListener('submit', getBookInfo);

/* Listen for click patron entries - will have to check if it is a return button in returnBookToLibrary */
patronEntries.addEventListener('click', returnBookToLibrary);
removeBookEntries.addEventListener('click', removeBookInLibrary);
removePatronEntries.addEventListener('click', removePatronInLibrary);
/*-----------------------------------------------------------*/
/* End of starter code - do *not* edit the code above. */
/*-----------------------------------------------------------*/


/** ADD your code to the functions below. DO NOT change the function signatures. **/


/*** Functions that don't edit DOM themselves, but can call DOM functions 
     Use the book and patron arrays appropriately in these functions.
 ***/

// Adds a new book to the global book list and calls addBookToLibraryTable()
function addNewBookToBookList(e) {
	e.preventDefault();

	// Add book book to global array - libraryBooks
	const newBookName = e.target.querySelector("#newBookName").value;
	const newBookAuthor = e.target.querySelector("#newBookAuthor").value;
	const newBookGenre = e.target.querySelector("#newBookGenre").value;
	const newBook = new Book(newBookName, newBookAuthor, newBookGenre);
	libraryBooks.push(newBook);
	// Call addBookToLibraryTable properly to add book to the DOM
	addBookToLibraryTable(newBook);
}

// Changes book patron information, and calls 
function loanBookToPatron(e) {
	e.preventDefault();

	// Get correct book and patron
	const bookId = e.target.querySelector("#loanBookId").value;
	const cardNumber  = e.target.querySelector("#loanCardNum").value;
	
	const book = libraryBooks.find(function(element) {return element.bookId == bookId;});
	const patron = patrons.find(function(element) {return element.cardNumber == cardNumber;});

	if (!bookId.trim() || !cardNumber.trim() || !book || !patron || book.patron) return;

	// Add patron to the book's patron property
	book.patron = patron;

	// Add book to the patron's book table in the DOM by calling addBookToPatronLoans()
	addBookToPatronLoans(book);

	// Cancel a previous loan's deadline when the same copy is checked out again.
	book.dueAt = Date.now() + 3000;
	book.setLoanTime();

	// update patron card number
	updatePatronCardNum(book);

}

// Changes book patron information and calls returnBookToLibraryTable()
function returnBookToLibrary(e){
	e.preventDefault();
	// check if return button was clicked, otherwise do nothing.
	if (e.target.classList.contains('return')) {
		// Call removeBookFromPatronTable()
		const parentTable = e.target.parentElement.parentElement.parentElement;
		const rowToRemove = e.target.parentElement.parentElement;
		parentTable.removeChild(rowToRemove);
		const bookIdToRemove = e.target.parentElement.parentElement.children[0].textContent;

		// get the correct book object to return from libraryBooks
		let i = 0;
		let length = libraryBooks.length;
		while (i < length) {
			const book = libraryBooks[i]
			if (book.bookId == bookIdToRemove) {
				// Change the book object to have a patron of 'null'
				book.patron = null;
				removeBookFromPatronTable(book)
				break;
			}
			i  = i + 1;
		}
	}
}

// Creates and adds a new patron
function addNewPatron(e) {
	e.preventDefault();

	// Add a new patron to global array - patrons
	const newPatron = new Patron(document.querySelector('#newPatronName').value);
	patrons.push(newPatron);

	// Call addNewPatronEntry() to add patron to the DOM
	addNewPatronEntry(newPatron);
}

// Gets book info and then displays
function getBookInfo(e) {
	e.preventDefault();

	// Get correct book
	const bookId = e.target.querySelector('#bookInfoId').value;
	let i = 0;
	let length = libraryBooks.length;
	while (i < length) {
		const book = libraryBooks[i]
		if (book.bookId == bookId) {
			displayBookInfo(book);
			// Call displayBookInfo
			displayBookInfo(book);
			break;
		}
		i  = i + 1;
	}
}


/*-----------------------------------------------------------*/
/*** DOM functions below - use these to create and edit DOM objects ***/

// Adds a book to the library table.
function addBookToLibraryTable(book) {
	// Add code here - bookTable

	// strong tag
	const strongTag = document.createElement('strong');

	// create the DOM elemlents
	const tableRow = document.createElement('tr');
	const bookIdEntry = document.createElement('td');
	const bookTitleEntry = document.createElement('td');
	const patronCardNumberEntry = document.createElement('td');
	const bookID = document.createTextNode(book.bookId);
	const bookTitle = document.createTextNode(book.title);

	// append the text node to the DOM
	bookIdEntry.appendChild(bookID);
	bookTitleEntry.appendChild(strongTag);
	strongTag.appendChild(bookTitle);

	// append the elemnts to the tableRow
	tableRow.appendChild(bookIdEntry);
	tableRow.appendChild(bookTitleEntry);
	tableRow.appendChild(patronCardNumberEntry);
	
	// append the new table entry to the bookTable
	bookTable.firstElementChild.appendChild(tableRow);
}


// Displays deatiled info on the book in the Book Info Section
function displayBookInfo(book) {
	// Add code here
	const bookInfoList = document.querySelector('#bookInfo').children;
	// update the Book ID
	// if Book ID is the same, do nothing
	const oldBookId = bookInfoList[0].children[0].textContent;

	bookInfoList[0].children[0].textContent = book.bookId;
	bookInfoList[1].children[0].textContent = book.title;
	bookInfoList[2].children[0].textContent = book.author;
	bookInfoList[3].children[0].textContent = book.genre;
	if (book.patron == null) {
		bookInfoList[4].children[0].textContent = 'N/A';
	} else {
		bookInfoList[4].children[0].textContent = book.patron.name;
	}
}

// Adds a book to a patron's book list with a status of 'Within due date'. 
// (don't forget to add a 'return' button).
function addBookToPatronLoans(book) {
	
	// strong tag
	const strongTag = document.createElement('strong');

	// span tag with class return
	const green = document.createElement('span');
	green.className = 'green';

	// button tag with class return
	const button = document.createElement('button');
	button.className = 'return';
	button.textContent = 'return';
	
	// create the DOM elemlents
	const tableRow = document.createElement('tr');
	const bookIdEntry = document.createElement('td');
	const bookTitleEntry = document.createElement('td');
	const statusEntry = document.createElement('td');
	const returnEntry = document.createElement('td');

	// append the text node to the DOM
	bookIdEntry.appendChild(document.createTextNode(book.bookId));
	bookTitleEntry.appendChild(strongTag);
	strongTag.appendChild(document.createTextNode(book.title));
	statusEntry.appendChild(green);
	green.appendChild(document.createTextNode('Within due date'));
	returnEntry.appendChild(button);
	tableRow.appendChild(bookIdEntry);
	tableRow.appendChild(bookTitleEntry);
	tableRow.appendChild(statusEntry);
	tableRow.appendChild(returnEntry);

	// find the correct table to add to
	let i = 0;
	let allChildren = patronEntries.children;
	let length = allChildren.length;
	while (i < length) {
		// if find the right part of the table, append the tableRow to it
		if (allChildren[i].children[1].children[0].textContent == book.patron.cardNumber) {
			allChildren[i].children[3].children[0].appendChild(tableRow);
			break;
		}
		i = i + 1;
	}
}

// Adds a new patron with no books in their table to the DOM, including name, card number,
// and blank book list (with only the <th> headers: BookID, Title, Status).
function addNewPatronEntry(patron) {
	// Add code here

	// build the DOM
	const divTag = document.createElement('div');
	divTag.className = 'patron';
	const pNameTag = document.createElement('p');
	pNameTag.textContent = 'Name: '; 
	const pCareNumberTag = document.createElement('p');
	pCareNumberTag.textContent = 'Card Number: '; 
	const h4Tag = document.createElement('h4');
	const spanPNameTag = document.createElement('span');
	spanPNameTag.className = 'bold';
	spanPNameTag.textContent = patron.name;
	pNameTag.appendChild(spanPNameTag);

	const spanPCareNumberTag = document.createElement('span');
	spanPCareNumberTag.className = 'bold';
	spanPCareNumberTag.textContent = patron.cardNumber;
	pCareNumberTag.appendChild(spanPCareNumberTag);

	h4Tag.textContent = 'Books on loan:';

	const table = document.createElement('table');
	table.className = 'patronLoansTable';
	const tbodyTag = document.createElement('tbody');
	const trTag = document.createElement('tr');
	const thTagBookID = document.createElement('th');
	thTagBookID.textContent = 'BookID';
	const thTagTitle = document.createElement('th');
	thTagTitle.textContent = 'Title';
	const thTagStatus = document.createElement('th');
	thTagStatus.textContent = 'Status';
	const thTagReturn = document.createElement('th');
	thTagReturn.textContent = 'Return';

	table.appendChild(tbodyTag);
	tbodyTag.appendChild(trTag);
	trTag.appendChild(thTagBookID);
	trTag.appendChild(thTagTitle);
	trTag.appendChild(thTagStatus);
	trTag.appendChild(thTagReturn);

	divTag.appendChild(pNameTag);
	divTag.appendChild(pCareNumberTag);
	divTag.appendChild(h4Tag);
	divTag.appendChild(table);
	
	// finally, add the the patronEntries
	patronEntries.appendChild(divTag);
}


// Removes book from patron's book table and remove patron card number from library book table
function removeBookFromPatronTable(book) {
	// Add code here
	// create the DOM elemlents
	const strongTag = document.createElement('strong');
	const tableRow = document.createElement('tr');
	const bookIdEntry = document.createElement('td');
	const bookTitleEntry = document.createElement('td');
	const patronCardNumberEntry = document.createElement('td');
	const bookID = document.createTextNode(book.bookId);
	const bookTitle = document.createTextNode(book.title);

	// append the text node to the DOM
	bookIdEntry.appendChild(bookID);
	bookTitleEntry.appendChild(strongTag);
	strongTag.appendChild(bookTitle);

	// append the elemnts to the tableRow
	tableRow.appendChild(bookIdEntry);
	tableRow.appendChild(bookTitleEntry);
	tableRow.appendChild(patronCardNumberEntry);

	// append the new table entry to the correct position
	const position = book.bookId;
	
	// remove the original row
	const parent = bookTable.firstElementChild.children[position+1].parentElement;
	const child = bookTable.firstElementChild.children[position+1];
	// append to the new table
	bookTable.firstElementChild.children[position+1].before(tableRow);
	parent.removeChild(child);
}

// Set status to red 'Overdue' in the book's patron's book table.
function changeToOverdue(book) {
	if (!book.patron || Date.now() < book.dueAt) return;
	// Add code here
	// find the patron how has the current book
	let i = 0;
	let allPatrons = document.querySelector('#patrons').children;
	while (i < allPatrons.length) {
		const eachPatron = allPatrons[i].children[3].children[0];
		const numBooks = eachPatron.childElementCount; // including the header
		if (numBooks > 1) {
			// if this patron actually borrowed book(s)
			let c = 1;
			while (c < numBooks) {
				// check bookId
				if (eachPatron.children[c].children[0].textContent == book.bookId) {
					let status = eachPatron.children[c].children[2].children[0];
					status.className = 'red';
					status.textContent = 'Overdue';
				}
				c += 1;
			}
		}
		i += 1;
	}
}

// update patron card number for a book that has been recently loaned out
function updatePatronCardNum(book) {
	// create the DOM elemlents
	const strongTag = document.createElement('strong');
	const tableRow = document.createElement('tr');
	const bookIdEntry = document.createElement('td');
	const bookTitleEntry = document.createElement('td');
	const patronCardNumberEntry = document.createElement('td');
	const bookID = document.createTextNode(book.bookId);
	const bookTitle = document.createTextNode(book.title);

	// append the text node to the DOM
	bookIdEntry.appendChild(bookID);
	bookTitleEntry.appendChild(strongTag);
	strongTag.appendChild(bookTitle);
	patronCardNumberEntry.appendChild(document.createTextNode(book.patron.cardNumber));

	// append the elemnts to the tableRow
	tableRow.appendChild(bookIdEntry);
	tableRow.appendChild(bookTitleEntry);
	tableRow.appendChild(patronCardNumberEntry);

	// append the new table entry to the correct position
	const position = book.bookId;

	// remove the original row
	const parent = bookTable.firstElementChild.children[position+1].parentElement;
	const child = bookTable.firstElementChild.children[position+1];
	// append to the new table and remove the old entry
	bookTable.firstElementChild.children[position+1].before(tableRow);
	parent.removeChild(child);
}

function removeBookInLibrary (e) {
	e.preventDefault();
	// check if return button was clicked, otherwise do nothing.
	if (e.target.classList.contains('removeBook')) {
		const bookId = document.querySelector('#removeBookId').value;
		// go to the bookTable
		let i = 1;
		const length = numberOfBooks;
		let found = false;
		while (i <= length) {
			const entryBookId = bookTable.firstElementChild.children[i].children[0].textContent;
			const bookIdString = document.querySelector('#removeBookId').value
			const bookId = parseInt(bookIdString);
			if (entryBookId == bookId) {
				found = true;
				// check whether the book has been loaned out or not
				const patronCardNumber = bookTable.firstElementChild.children[i].children[2].textContent.replace(/\s/g, '');
				if (patronCardNumber == "") {
					// update the bookTable
					removeFromBookTable(bookId);
					// decrement the counter
					numberOfBooks -= 1;
					// remove the book from the libraryBooks
					removeFromlibraryBooks(bookId);
				} else {
					window.alert("Cannot remove the book with id " + bookIdString + " because it has been loaned out to the patron with card number " + patronCardNumber);
				}
				break;
			}
			i += 1;
		}
		if (found == false) {
			window.alert("Book ID is invalid");
		}
	}
}

function removeFromlibraryBooks(bookId) {
	// loop through the array and remove the book with id bookId
	let i = 0;
	let length = libraryBooks.length;
	while (i < length) {
		if (libraryBooks[i].bookId == bookId) {
			libraryBooks.splice(i,1);
			break;
		}
		i += 1
	}
}

function removeFromBookTable (bookId) {
	let i = 1;
	let length = numberOfBooks;
	while (i <= length) {
		// find the child node to remove from the table
		const childNode = bookTable.firstElementChild.children[i];
		const childNodeBookId = childNode.children[0].textContent;
		if (bookId == childNodeBookId) {
			bookTable.firstElementChild.removeChild(childNode); break;
		}
		i += 1
	}
}

function removePatronInLibrary (e) {
	e.preventDefault();
	// check if return button was clicked, otherwise do nothing.
	if (e.target.classList.contains('removePatron')) {
		// patrons
		const patronCardNumber = document.querySelector('#removePatronId').value; // user input value
		const patronsTable = document.querySelector('#patrons').children;
		const length = patronsTable.length;
		let found = false;
		let i = 0;
		// upda the table
		while (i < length) {
			const cardNumber = patronsTable[i].children[1].children[0].textContent; // table value
			if (patronCardNumber == cardNumber) {
				found = true;
				if (patronsTable[i].children[3].children[0].children.length > 1) {
					// it means that the patron current have books that haven't returned
					window.alert("Cannot delete this patron because he/she has books that haven't returned yet.");
				} else {
					const childNode = patronsTable[i];
					const parentNode = document.querySelector('#patrons');
					parentNode.removeChild(childNode);
					// udpate the counter
					numberOfPatrons -= 1;
					updatePatronArray(patronCardNumber);
					break;
				}
			}
			i += 1
		}
		if (found == false) {
			window.alert("Please input a valid card number.");
		}
	}
}

function updatePatronArray(patronCardNumber) {
	let i = 0;
	let length = patrons.length;
	while (i < length) {
		if (patrons[i].cardNumber == patronCardNumber) {
			patrons.splice(i,1);
			break;
		}
		i += 1
	}
}