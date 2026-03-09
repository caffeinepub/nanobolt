import Runtime "mo:core/Runtime";

actor {
  public type FlavoredImage = {
    prompt : Text;
    style : Text;
    url : Text;
  };

  public shared ({ caller }) func generateImage(prompt : Text, style : Text) : async FlavoredImage {
    Runtime.trap("This should be implemented in frontend");
  };
};
