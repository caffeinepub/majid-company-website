import Text "mo:core/Text";

actor {
  public shared ({ caller }) func greet(name : Text) : async Text {
    "Welcome to Majid Company, " # name # "!";
  };
};
