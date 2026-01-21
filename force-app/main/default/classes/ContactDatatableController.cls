public with sharing class ContactDatatableController {
    
    @AuraEnabled
    public static List<Contact> getContacts(){
        return [Select Id, Name, Account.Name, Phone, Email, MailingAddress from Contact ORDER BY Name ASC];
    }
}