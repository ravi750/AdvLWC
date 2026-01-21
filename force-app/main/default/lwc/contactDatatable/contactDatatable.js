import { LightningElement } from 'lwc';
import getContacts from '@salesforce/apex/ContactDatatableController.getContacts';

export default class ContactDatatable extends LightningElement {

    //table row actions
    rowActions = [
        {
            label: 'View',
            name: 'view'
        },
        {
            label: 'Edit',
            name: 'edit'
        },
        {
            label: 'Delete',
            name: 'delete'
        }
    ];

    //Table columns
    contactColumns = [
        { 
            label: 'Name', 
            fieldName: 'ContactURL', 
            type: 'url', 
            typeAttributes: {
                label: {
                    fieldName:'Name'
                }, 
                target:'_blank',
                tooltip:'View Contact!'
            },
            sortable: true 
        },
        { 
            label: 'Account Name', 
            fieldName: 'AccountURL',
            type: 'url',
            typeAttributes:{
                label: {
                    fieldName: 'AccountName'
                },
                target: '_blank',
                tooltip: 'View Account!'
            },
            sortable: true
        },
        { label: 'Phone', fieldName:'Phone', type: 'phone',
            sortable: true},
        { label: 'Email', fieldName: 'Email', type: 'email',
            sortable: true},
        { label: 'Street', fieldName: 'Street',
            sortable: true},
        { label: 'City', fieldName: 'City',
            sortable: true},
        { label: 'State', fieldName: 'State',
            sortable: true},
        { label: 'Country', fieldName: 'Country',
            sortable: true},
        { label: 'PostalCode', fieldName: 'PostalCode',
            sortable: true},
        {
            type: 'action',
            typeAttributes: {
                rowActions: this.rowActions,
                menuAligment: 'auto'
            }
        }
    ];

    //Table data
    contacts = [];

    //Sorting Attributes
    sortedBy = 'Name';
    sortedDirection = 'asc';
    defaultSortDirection = 'asc';

    //this method will be called when the component is inserted in the DOM
    connectedCallback(){
        console.log('hello');

        //call the apex method
        getContacts()
        .then(contacts => {
            contacts.forEach(contact => {
                contact.ContactURL = '/' + contact.Id;
                contact.AccountURL = '/' + contact.Account?.Id;
                contact.AccountName = contact.Account?.Name;
                contact.Street = contact.MailingAddress?.street;
                contact.City = contact.MailingAddress?.city;
                contact.State = contact.MailingAddress?.state;
                contact.Country = contact.MailingAddress?.country;
                contact.PostalCode = contact.MailingAddress?.postalCode;
            })
            console.log('contacts==', contacts);
            this.contacts = contacts;
        })
        .catch(error => console.log(error));
    }

    handleRowAction(event){
        console.log(JSON.stringify(event.detail));
        const actionName = event.detail?.action?.name;
        const row = event.detail?.row;
        console.log('Record Details:');
        console.log(JSON.stringify(row));

        switch (actionName) {
            case 'view':
                console.log('You clicked on View');
                break;
            case 'edit':
                console.log('You clicked on Edit');
                break;
            case 'delete':
                console.log('You clicked on Delete');
                break;
            default:
                break;
        }

    }

    handleSort(event){
        console.log(JSON.stringify(event.detail));
    }
}