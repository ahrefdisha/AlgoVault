#include <iostream>
#include <vector>
#include "src/record.h"

using namespace std;

vector<Record> records;

void addRecord() {
    Record r;

    cin.ignore();

    cout << "\nEnter Problem Name: ";
    getline(cin, r.problemName);

    cout << "Enter Difficulty: ";
    getline(cin, r.difficulty);

    cout << "Enter Topic: ";
    getline(cin, r.topic);

    records.push_back(r);

    cout << "\nRecord Added Successfully!\n";
}

void displayRecords() {

    if(records.empty()) {
        cout << "\nNo Records Found.\n";
        return;
    }

    cout << "\n===== Records =====\n";

    for(int i=0;i<records.size();i++) {

        cout << "\nProblem : " << records[i].problemName << endl;
        cout << "Difficulty : " << records[i].difficulty << endl;
        cout << "Topic : " << records[i].topic << endl;
    }
}

int main() {

    int choice;

    do {

        cout << "\n========== AlgoVault ==========\n";
        cout << "1. Add Record\n";
        cout << "2. Display Records\n";
        cout << "3. Exit\n";
        cout << "Enter Choice : ";
        cin >> choice;

        switch(choice) {

            case 1:
                addRecord();
                break;

            case 2:
                displayRecords();
                break;

            case 3:
                cout << "\nThank You!\n";
                break;

            default:
                cout << "\nInvalid Choice\n";
        }

    } while(choice != 3);

    return 0;
}
